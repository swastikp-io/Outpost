import { afterEach, describe, expect, it, vi } from "vitest";

import { WAITLIST_ENDPOINT, isValidEmail, submitWaitlist } from "@/lib/waitlist";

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

  it("posts normalized email and source to the Apps Script endpoint", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );

    const result = await submitWaitlist(" Sam@LumenLabs.io ", "footer");

    expect(result).toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledWith(
      WAITLIST_ENDPOINT,
      expect.objectContaining({
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ email: "sam@lumenlabs.io", source: "footer" }),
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
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response("Server error", { status: 500 }),
    );

    await expect(submitWaitlist("sam@lumenlabs.io")).rejects.toThrow("waitlist_http_500");
  });
});
