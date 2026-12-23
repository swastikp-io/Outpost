import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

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

  it("shows sending then joined message on success", async () => {
    let resolveFetch: ((res: Response) => void) | undefined;
    vi.spyOn(globalThis, "fetch").mockImplementation(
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
