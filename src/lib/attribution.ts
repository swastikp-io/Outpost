export const ATTRIBUTION_STORAGE_KEY = "outpost_first_touch_attribution";

const UTM_PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

export type AttributionData = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  referrer?: string;
};

let memoryFallback: AttributionData | null = null;

function readFromUrlAndReferrer(): AttributionData {
  if (typeof window === "undefined") return {};

  const data: AttributionData = {};
  try {
    const params = new URLSearchParams(window.location.search);
    for (const key of UTM_PARAMS) {
      const value = params.get(key)?.trim();
      if (value) {
        data[key] = value;
      }
    }
  } catch {
    // Ignore malformed query strings.
  }

  try {
    const referrer = typeof document !== "undefined" ? document.referrer.trim() : "";
    if (referrer) {
      data.referrer = referrer;
    }
  } catch {
    // Ignore inaccessible document.referrer.
  }

  return data;
}

/**
 * Captures first-touch UTM parameters and document.referrer once and persists
 * them in localStorage without overwriting any previously stored values.
 */
export function captureFirstTouchAttribution(): AttributionData {
  if (typeof window === "undefined") return {};

  try {
    const existingRaw = window.localStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    if (existingRaw !== null) {
      const parsed = JSON.parse(existingRaw) as unknown;
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        const record = parsed as AttributionData;
        memoryFallback = record;
        return record;
      }
    }
  } catch {
    // localStorage may be blocked or contain invalid JSON; fall through to in-memory fallback.
  }

  if (memoryFallback !== null) {
    return memoryFallback;
  }

  const captured = readFromUrlAndReferrer();
  memoryFallback = captured;

  try {
    window.localStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(captured));
  } catch {
    // Ignore storage quota or SecurityError when localStorage is blocked.
  }

  return captured;
}

export function getFirstTouchAttribution(): AttributionData {
  return captureFirstTouchAttribution();
}

export function resetAttributionMemoryForTests(): void {
  memoryFallback = null;
}
