import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { FeaturePanel } from "@/components/FeaturePanel";
import { WaitlistForm } from "@/components/WaitlistForm";
import { WAITLIST_ENDPOINT } from "@/lib/waitlist";
import { routeTree } from "@/routeTree.gen";

describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes("/");
    expect(matches.at(-1)?.routeId).toBe("/");
    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("no longer defines /compare/* routes in the router tree", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    for (const path of [
      "/compare/claude-projects",
      "/compare/chatgpt-projects",
      "/compare/jasper",
      "/compare/copy-ai",
      "/compare/hubspot",
      "/compare/notion",
    ]) {
      const matches = router.matchRoutes(path);
      expect(matches.at(-1)?.routeId).toBe(rootRouteId);
    }
  });
});

describe("WaitlistForm states", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("shows exact validation error for incomplete email", () => {
    render(<WaitlistForm source="hero" surface="blue" idPrefix="test-error" />);
    const input = screen.getByLabelText("Work email");
    fireEvent.change(input, { target: { value: "sam@company" } });
    fireEvent.click(screen.getByRole("button", { name: "JOIN THE WAITLIST" }));

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Enter a full email address, like name@company.com.",
    );
  });

  it("shows sending then joined message and saves attribution on follow-up answer", async () => {
    let resolveFetch: ((res: Response) => void) | undefined;
    const fetchMock = vi.spyOn(globalThis, "fetch").mockImplementationOnce(
      () =>
        new Promise<Response>((resolve) => {
          resolveFetch = resolve;
        }),
    );

    render(<WaitlistForm source="footer" surface="light" idPrefix="test-join" />);
    const input = screen.getByLabelText("Work email");
    fireEvent.change(input, { target: { value: "sam@company.com" } });
    fireEvent.click(screen.getByRole("button", { name: "JOIN THE WAITLIST" }));

    expect(screen.getByRole("button", { name: "JOINING…" })).toBeDisabled();

    resolveFetch?.(
      new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent(
        "You're on the list. We'll email you when access opens.",
      );
    });

    expect(screen.getByText("How did you hear about us?")).toBeInTheDocument();

    fetchMock.mockResolvedValueOnce(
      new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );

    fireEvent.click(screen.getByRole("button", { name: "LinkedIn" }));

    await waitFor(() => {
      expect(screen.getByText("Thanks — saved.")).toBeInTheDocument();
    });

    expect(fetchMock).toHaveBeenNthCalledWith(
      2,
      WAITLIST_ENDPOINT,
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({
          email: "sam@company.com",
          source: "footer",
          cta_location: "final",
          event: "attribution",
          how_did_you_hear: "LinkedIn",
        }),
      }),
    );
  });

  it("shows failed message and keeps the typed email when request fails", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("error", { status: 500 }));

    render(<WaitlistForm source="footer" surface="light" idPrefix="test-fail" />);
    const input = screen.getByLabelText("Work email");
    fireEvent.change(input, { target: { value: "sam@company.com" } });
    fireEvent.click(screen.getByRole("button", { name: "JOIN THE WAITLIST" }));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(
        "We couldn't save your email. Check your connection and try again.",
      );
    });
    expect(input).toHaveValue("sam@company.com");
    expect(globalThis.fetch).toHaveBeenCalledWith(WAITLIST_ENDPOINT, expect.anything());
  });
});

describe("FeaturePanel auto-cycle", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("cycles through items every second and wraps back to the first item", () => {
    vi.useFakeTimers();

    render(
      <FeaturePanel
        imageSrc="/images/dawn.jpg"
        imageAlt="Soft dawn horizon"
        title="Context that stays put"
        caption="Record it once."
        captionTone="mist"
        groupId="test-cycle"
        items={[
          { label: "Product and customers", art: "tower" },
          { label: "Competitors and positioning", art: "position" },
          { label: "Decisions and why", art: "decisions" },
        ]}
      />,
    );

    const opt1 = screen.getByRole("radio", { name: "Product and customers" });
    const opt2 = screen.getByRole("radio", { name: "Competitors and positioning" });
    const opt3 = screen.getByRole("radio", { name: "Decisions and why" });

    expect(opt1).toBeChecked();

    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(opt2).toBeChecked();

    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(opt3).toBeChecked();

    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(opt1).toBeChecked();
  });
});
