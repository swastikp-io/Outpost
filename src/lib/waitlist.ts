import type { AttributionData } from "@/lib/attribution";

// Waitlist submission via Google Apps Script Web App.
// Contract:
// - resolves { ok: true } for a new address AND for one already on the list (never reveal duplicates)
// - rejects only when the email is invalid or the request itself fails

export const EMAIL_ERROR = "Add a full email, like name@company.com";

export const WAITLIST_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbynHfS89JD023h1hDceEC6TuDxRqEQGCCBaNhnaeiCp-wwisQvKu7Ap8wW0HAjnJzDr/exec";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/;

export function isValidEmail(value: string): boolean {
  const email = value.trim();
  return email.length > 0 && email.length <= 254 && EMAIL_PATTERN.test(email);
}

export type WaitlistSource = "hero" | "footer";
export type CtaLocation = "hero" | "final";
export type WaitlistResult = { ok: true };

export function toCtaLocation(source: WaitlistSource): CtaLocation {
  return source === "footer" ? "final" : "hero";
}

async function postWaitlistPayload(payload: Record<string, unknown>): Promise<Response> {
  return fetch(WAITLIST_ENDPOINT, {
    method: "POST",
    // text/plain avoids a CORS preflight OPTIONS request, which Apps Script does not handle.
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload),
  });
}

export async function submitWaitlist(
  email: string,
  source: WaitlistSource = "hero",
  attribution?: AttributionData,
): Promise<WaitlistResult> {
  if (!isValidEmail(email)) throw new Error("invalid_email");

  const normalized = email.trim().toLowerCase();
  const payload: Record<string, unknown> = {
    email: normalized,
    source,
    cta_location: toCtaLocation(source),
    ...(attribution ?? {}),
  };

  const response = await postWaitlistPayload(payload);
  const data = response.ok
    ? ((await response.json().catch(() => null)) as { ok?: boolean } | null)
    : null;

  if (response.ok && (!data || data.ok !== false)) {
    return { ok: true };
  }

  // If the backend rejects unknown fields, retry once with the minimal { email, source } payload.
  if (response.status === 400 || response.status === 422 || (response.ok && data?.ok === false)) {
    const fallbackResponse = await postWaitlistPayload({ email: normalized, source });
    if (!fallbackResponse.ok) {
      throw new Error(`waitlist_http_${fallbackResponse.status}`);
    }
    const fallbackData = (await fallbackResponse.json().catch(() => null)) as {
      ok?: boolean;
    } | null;
    if (fallbackData && fallbackData.ok === false) {
      throw new Error("waitlist_rejected");
    }
    return { ok: true };
  }

  throw new Error(`waitlist_http_${response.status}`);
}

export async function submitWaitlistAttribution(
  email: string,
  howDidYouHear: string,
  source: WaitlistSource = "hero",
): Promise<void> {
  if (!isValidEmail(email)) return;

  const normalized = email.trim().toLowerCase();
  try {
    await postWaitlistPayload({
      email: normalized,
      source,
      cta_location: toCtaLocation(source),
      event: "attribution",
      how_did_you_hear: howDidYouHear,
    });
  } catch {
    // Graceful failure: signup already succeeded, so never surface an error to the user.
  }
}
