import { afterEach, describe, expect, it, vi } from "vitest";

import {
  ATTRIBUTION_STORAGE_KEY,
  captureFirstTouchAttribution,
  resetAttributionMemoryForTests,
} from "@/lib/attribution";
import {
  WAITLIST_ENDPOINT,
  isValidEmail,
  submitWaitlist,
  submitWaitlistAttribution,
} from "@/lib/waitlist";

describe("waitlist email validation", () => {
  it("accepts a full email", () => {
    expect(isValidEmail("sam@lumenlabs.io")).toBe(true);
  });

  it("rejects an email without a full domain", () => {
    expect(isValidEmail("sam@lumenlabs")).toBe(false);
    expect(isValidEmail("")).toBe(false);
    expect(isValidEmail("sam lumenlabs.io")).toBe(false);
  });
});

describe("submitWaitlist", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("posts normalized email, source, cta_location, and attribution to the Apps Script endpoint", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );

    const result = await submitWaitlist(" Sam@LumenLabs.io ", "footer", {
      utm_source: "linkedin",
      utm_medium: "social",
      utm_campaign: "launch",
    });

    expect(result).toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledWith(
      WAITLIST_ENDPOINT,
      expect.objectContaining({
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          email: "sam@lumenlabs.io",
          source: "footer",
          cta_location: "final",
          utm_source: "linkedin",
          utm_medium: "social",
          utm_campaign: "launch",
        }),
      }),
    );
  });

  it("falls back to minimal payload when backend rejects extra fields", async () => {
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ ok: false }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
      )
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ ok: true }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
      );

    const result = await submitWaitlist("sam@lumenlabs.io", "hero", { utm_source: "x" });
    expect(result).toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock).toHaveBeenNthCalledWith(
      2,
      WAITLIST_ENDPOINT,
      expect.objectContaining({
        body: JSON.stringify({ email: "sam@lumenlabs.io", source: "hero" }),
      }),
    );
  });

  it("treats a duplicate submission as success", async () => {
    vi.spyOn(globalThis, "fetch").mockImplementation(() =>
      Promise.resolve(
        new Response(JSON.stringify({ ok: true }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
      ),
    );

    await expect(submitWaitlist("sam@lumenlabs.io")).resolves.toEqual({ ok: true });
    await expect(submitWaitlist("SAM@lumenlabs.io ")).resolves.toEqual({ ok: true });
  });

  it("rejects when the request fails", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("Server error", { status: 500 }));

    await expect(submitWaitlist("sam@lumenlabs.io")).rejects.toThrow("waitlist_http_500");
  });
});

describe("submitWaitlistAttribution", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("swallows errors so the user still sees success", async () => {
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("network_down"));
    await expect(
      submitWaitlistAttribution("sam@lumenlabs.io", "LinkedIn", "hero"),
    ).resolves.toBeUndefined();
  });
});

describe("captureFirstTouchAttribution", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    resetAttributionMemoryForTests();
    window.localStorage.clear();
  });

  it("persists first-touch UTMs and does not overwrite on subsequent visits", () => {
    window.history.replaceState(
      {},
      "",
      "/?utm_source=linkedin&utm_medium=social&utm_campaign=launch",
    );
    const first = captureFirstTouchAttribution();
    expect(first).toEqual({
      utm_source: "linkedin",
      utm_medium: "social",
      utm_campaign: "launch",
    });

    resetAttributionMemoryForTests();
    window.history.replaceState({}, "", "/?utm_source=x&utm_campaign=other");
    const second = captureFirstTouchAttribution();
    expect(second).toEqual(first);
    expect(JSON.parse(window.localStorage.getItem(ATTRIBUTION_STORAGE_KEY) ?? "{}")).toEqual(first);
  });

  it("works when localStorage throws", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new DOMException("Blocked", "SecurityError");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("Blocked", "SecurityError");
    });

    window.history.replaceState({}, "", "/?utm_source=x");
    expect(captureFirstTouchAttribution()).toEqual({ utm_source: "x" });
  });
});
