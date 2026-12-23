import { useEffect, useState } from "react";

import { OutpostLockup, OutpostMark } from "@/components/Mark";

const NAV_LINKS = [
  { label: "How it works", href: "#how-it-works" },
  { label: "What it remembers", href: "#what-it-remembers" },
  { label: "FAQ", href: "#faq" },
] as const;

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function updateScrollState() {
      const hero = document.getElementById("hero");
      if (!hero) {
        setScrolled(window.scrollY > 40);
        return;
      }
      const rect = hero.getBoundingClientRect();
      // Transition to white with bottom rule once the hero has scrolled past the 72px header.
      setScrolled(rect.bottom <= 72);
    }

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const onBlue = !scrolled && !menuOpen;

  return (
    <header
      className={`sticky top-0 z-50 h-[72px] w-full ${
        onBlue ? "bg-blue text-paper" : "border-b border-rule bg-paper text-ink"
      }`}
    >
      <div className="outpost-container flex h-full items-center justify-between gap-4">
        <a
          href="#top"
          aria-label="Outpost home"
          onClick={() => setMenuOpen(false)}
          className={`inline-flex min-h-[44px] items-center ${onBlue ? "focus-on-blue" : ""}`}
        >
          <OutpostLockup tone={onBlue ? "blue" : "light"} />
        </a>

        {/* Desktop navigation links */}
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`font-sans text-[15px] leading-[22px] transition-opacity hover:opacity-80 ${
                onBlue ? "focus-on-blue text-paper" : "text-ink"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA button matching PDF p.9 (inverted on blue) and p.10 (blue on white) */}
        <div className="hidden md:flex md:items-center md:gap-5">
          <div className="flex items-center gap-5 lg:hidden">
            {NAV_LINKS.slice(0, 2).map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`font-sans text-[14px] leading-[20px] whitespace-nowrap transition-opacity hover:opacity-80 ${
                  onBlue ? "focus-on-blue text-paper" : "text-ink"
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>

          <a
            href="#waitlist"
            className={`outpost-btn type-action inline-flex h-[44px] shrink-0 items-stretch border ${
              onBlue
                ? "focus-on-blue border-paper bg-paper text-blue hover:bg-mist"
                : "border-blue bg-blue text-paper hover:bg-[#1042BA]"
            }`}
          >
            <span
              className={`flex w-[44px] shrink-0 items-center justify-center border-r ${
                onBlue ? "border-paper bg-blue text-paper" : "border-blue bg-paper text-blue"
              }`}
            >
              <OutpostMark
                size={18}
                variant={onBlue ? "white-split" : "solid"}
                className="outpost-btn-mark"
              />
            </span>
            <span className="flex items-center px-5 whitespace-nowrap">JOIN THE WAITLIST</span>
          </a>
        </div>

        {/* Mobile hamburger menu button (44px+ touch target) */}
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
          className={`inline-flex size-[44px] cursor-pointer items-center justify-center md:hidden ${
            onBlue ? "focus-on-blue text-paper" : "text-ink"
          }`}
        >
          {menuOpen ? (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.75" />
            </svg>
          ) : (
            <svg width="22" height="16" viewBox="0 0 22 16" fill="none" aria-hidden="true">
              <path d="M0 1.5h22M0 8h22M0 14.5h22" stroke="currentColor" strokeWidth="1.75" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen ? (
        <div
          id="mobile-nav-menu"
          className="border-b border-rule bg-paper px-5 pt-2 pb-6 md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[48px] items-center border-b border-rule font-sans text-[16px] text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#waitlist"
            onClick={() => setMenuOpen(false)}
            className="outpost-btn type-action mt-5 inline-flex h-[48px] w-full items-stretch border border-blue bg-blue text-paper"
          >
            <span className="flex w-[48px] shrink-0 items-center justify-center border-r border-blue bg-paper text-blue">
              <OutpostMark size={18} variant="solid" className="outpost-btn-mark" />
            </span>
            <span className="flex flex-1 items-center justify-center px-4 whitespace-nowrap">
              JOIN THE WAITLIST
            </span>
          </a>
        </div>
      ) : null}
    </header>
  );
}
