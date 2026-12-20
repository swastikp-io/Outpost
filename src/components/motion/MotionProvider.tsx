import Lenis from "lenis";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { isHoverCapable, prefersReducedMotion, useReducedMotionPref } from "@/hooks/useInView";

type ScrollToOptions = { offset?: number; immediate?: boolean };

type MotionCtxValue = {
  scrollTo: (target: string | HTMLElement, options?: ScrollToOptions) => void;
  reducedMotion: boolean;
};

const NAV_OFFSET_PX = -96;

const MotionCtx = createContext<MotionCtxValue>({
  scrollTo: (target) => {
    if (typeof document === "undefined") return;
    const el = typeof target === "string" ? document.querySelector(target) : target;
    el?.scrollIntoView({ behavior: "auto", block: "start" });
  },
  reducedMotion: false,
});

export function useSmoothScroll() {
  return useContext(MotionCtx);
}

/**
 * Root motion wrapper:
 * - LazyMotion (domAnimation) keeps added motion bundle well under 60kb gzipped
 * - MotionConfig respects prefers-reduced-motion="user"
 * - Single RAF-loop Lenis smooth scroller (disabled under reduced motion)
 * - Global smooth anchor-link interception with nav-height offset
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotionPref();
  const lenisRef = useRef<Lenis | null>(null);
  const [ready, setReady] = useState(false);

  const scrollTo = useCallback((target: string | HTMLElement, options?: ScrollToOptions) => {
    if (typeof window === "undefined") return;
    const offset = options?.offset ?? NAV_OFFSET_PX;
    const immediate = options?.immediate ?? prefersReducedMotion();
    const lenis = lenisRef.current;

    if (lenis && !prefersReducedMotion()) {
      lenis.scrollTo(target, { offset, immediate });
      return;
    }

    const el =
      typeof target === "string"
        ? target === "#top"
          ? document.documentElement
          : document.querySelector<HTMLElement>(target)
        : target;
    if (!el) return;
    if (target === "#top") {
      window.scrollTo({ top: 0, behavior: immediate ? "auto" : "smooth" });
      return;
    }
    const y = Math.max(0, el.getBoundingClientRect().top + window.scrollY + offset);
    window.scrollTo({ top: y, behavior: immediate ? "auto" : "smooth" });
  }, []);

  useEffect(() => {
    setReady(true);
    // Disable Lenis under reduced motion or on touch devices (native momentum scroll is faster & 0ms TBT).
    if (typeof window === "undefined" || reducedMotion || !isHoverCapable()) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 0.9,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      autoRaf: false,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // Smoothly scroll all same-page hash links through Lenis with nav offset.
  useEffect(() => {
    if (!ready) return;
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = href === "#top" ? document.documentElement : document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      if (href === "#top") {
        scrollTo("#top", { offset: 0 });
      } else {
        scrollTo(href, { offset: NAV_OFFSET_PX });
      }
      if (window.history?.pushState) {
        window.history.pushState(null, "", href);
      }
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [ready, scrollTo]);

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <MotionCtx.Provider value={{ scrollTo, reducedMotion }}>{children}</MotionCtx.Provider>
      </MotionConfig>
    </LazyMotion>
  );
}

