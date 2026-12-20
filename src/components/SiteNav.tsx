import { m, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { useSmoothScroll } from "./motion/MotionProvider";
import { Logo } from "./PixelMark";
import { PixelButton } from "./PixelButton";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "#what", id: "what", label: "What is Outpost" },
  { href: "#capabilities", id: "capabilities", label: "Capabilities" },
  { href: "#how", id: "how", label: "How it works" },
  { href: "#founder", id: "founder", label: "Founder" },
] as const;

export function SiteNav() {
  const { scrollTo, reducedMotion } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const lastYRef = useRef(0);
  const headerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });
  const scaleX = reducedMotion ? scrollYProgress : smoothProgress;

  // Transparent at top; gains blur + border past 24px; hides on scroll down, shows on scroll up.
  useEffect(() => {
    let ticking = false;
    lastYRef.current = window.scrollY;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      setScrolled(y > 24);

      const delta = y - lastYRef.current;
      const hasFocus = headerRef.current?.contains(document.activeElement);
      if (y <= 80 || hasFocus) {
        setHidden(false);
      } else if (delta > 6) {
        setHidden(true);
      } else if (delta < -6) {
        setHidden(false);
      }
      lastYRef.current = y;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track active section via IntersectionObserver.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;

    const visibleMap = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleMap.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleMap.delete(entry.target.id);
          }
        }
        if (window.scrollY < 160) {
          setActiveId("");
          return;
        }
        let bestId = "";
        let bestRatio = 0;
        for (const [id, ratio] of visibleMap.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        if (bestId) setActiveId(bestId);
      },
      {
        rootMargin: "-20% 0px -45% 0px",
        threshold: [0, 0.15, 0.35, 0.6],
      },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Scrolls to the hero email field and focuses it; falls back to the closing form.
  function goToHeroField() {
    const field = document.getElementById("waitlist-email-hero");
    if (field) {
      scrollTo(field, { offset: -Math.round(window.innerHeight * 0.38) });
      window.setTimeout(() => field.focus({ preventScroll: true }), 180);
      return;
    }
    scrollTo("#waitlist");
  }

  return (
    <>
      <div aria-hidden="true" className="h-20 md:h-24" />
      <header
        ref={headerRef}
        onFocusCapture={() => setHidden(false)}
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-[transform,background-color,border-color,backdrop-filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          scrolled
            ? "border-b border-line bg-ink/82 backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
          hidden ? "-translate-y-full" : "translate-y-0",
        )}
      >
        <div className="wrap flex h-20 items-center md:h-24">
          <a href="#top" aria-label="Outpost, back to top" className="shrink-0">
            <Logo size={34} className="md:hidden" />
            <Logo size={40} className="hidden md:inline-flex" />
          </a>
          <nav aria-label="Sections" className="ml-16 hidden gap-10 lg:flex xl:ml-[150px]">
            {LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative py-1 text-[18px] transition-colors duration-200",
                    isActive ? "text-cream" : "text-cream/70 hover:text-cream",
                  )}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-0 -bottom-0.5 h-[2px] origin-left bg-pink transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      isActive ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </a>
              );
            })}
          </nav>
          <PixelButton
            variant="cream"
            onClick={goToHeroField}
            className="ml-auto h-11 gap-3 px-4 text-[16px] md:h-14 md:gap-4 md:px-6 md:text-[18px]"
          >
            Join the waitlist
          </PixelButton>
        </div>

        {/* Thin scroll-progress bar under the nav */}
        <m.div
          aria-hidden="true"
          style={{ scaleX, transformOrigin: "0% 50%" }}
          className="pointer-events-none h-[2px] w-full bg-gradient-to-r from-pink via-orange to-peach"
        />
      </header>
    </>
  );
}
