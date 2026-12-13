// Waitlist submission via Google Apps Script Web App.
// Contract:
// - resolves { ok: true } for a new address AND for one already on the list (never reveal duplicates)
// - rejects only when the email is invalid or the request itself fails

export const EMAIL_ERROR = "Add a full email, like name@company.com";

export const WAITLIST_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbzZdBsmdJ7jkI1-ni9XVDYqv-RbecTqEWe7jc_Qnb_ucKA-gTso6RF1f59yd65Os7QC/exec";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/;

export function isValidEmail(value: string): boolean {
  const email = value.trim();
  return email.length > 0 && email.length <= 254 && EMAIL_PATTERN.test(email);
}

export type WaitlistResult = { ok: true };

export async function submitWaitlist(
  email: string,
  source: "hero" | "footer" = "hero",
): Promise<WaitlistResult> {
  if (!isValidEmail(email)) throw new Error("invalid_email");

  const normalized = email.trim().toLowerCase();
  const response = await fetch(WAITLIST_ENDPOINT, {
    method: "POST",
    // text/plain avoids a CORS preflight OPTIONS request, which Apps Script does not handle.
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ email: normalized, source }),
  });

  if (!response.ok) {
    throw new Error(`waitlist_http_${response.status}`);
  }

  const data = (await response.json().catch(() => null)) as { ok?: boolean } | null;
  if (data && data.ok === false) {
    throw new Error("waitlist_rejected");
  }

  return { ok: true };
}
