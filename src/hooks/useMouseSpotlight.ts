import { useCallback, useEffect, useRef } from "react";

import { isHoverCapable, prefersReducedMotion } from "./useInView";

/**
 * Tracks mouse coordinates inside an element and writes CSS custom properties
 * `--mx` and `--my` (plus optional `--rx` / `--ry` tilt ratios in [-1, 1]) directly
 * on the DOM node. Zero React re-renders per mouse move; disabled on touch and
 * reduced-motion devices.
 */
export function useMouseSpotlight<T extends HTMLElement>({
  enableTilt = false,
}: { enableTilt?: boolean } = {}) {
  const ref = useRef<T>(null);
  const rafRef = useRef<number>(0);
  const lastCoords = useRef<{ x: number; y: number; w: number; h: number } | null>(null);

  const flush = useCallback(() => {
    rafRef.current = 0;
    const el = ref.current;
    const coords = lastCoords.current;
    if (!el || !coords) return;
    el.style.setProperty("--mx", `${coords.x}px`);
    el.style.setProperty("--my", `${coords.y}px`);
    if (enableTilt && coords.w > 0 && coords.h > 0) {
      const nx = (coords.x / coords.w - 0.5) * 2;
      const ny = (coords.y / coords.h - 0.5) * 2;
      el.style.setProperty("--nx", nx.toFixed(4));
      el.style.setProperty("--ny", ny.toFixed(4));
    }
  }, [enableTilt]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!isHoverCapable() || prefersReducedMotion()) return;

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = el.getBoundingClientRect();
      lastCoords.current = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        w: rect.width,
        h: rect.height,
      };
      el.dataset["spotActive"] = "true";
      if (!rafRef.current) {
        rafRef.current = window.requestAnimationFrame(flush);
      }
    };

    const handleLeave = () => {
      el.dataset["spotActive"] = "false";
      if (enableTilt) {
        el.style.setProperty("--nx", "0");
        el.style.setProperty("--ny", "0");
      }
    };

    el.addEventListener("pointermove", handleMove, { passive: true });
    el.addEventListener("pointerleave", handleLeave, { passive: true });
    return () => {
      el.removeEventListener("pointermove", handleMove);
      el.removeEventListener("pointerleave", handleLeave);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, [enableTilt, flush]);

  return ref;
}

