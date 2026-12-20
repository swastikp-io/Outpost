import { useEffect, useState } from "react";

import { prefersReducedMotion } from "./useInView";

/**
 * Smoothly counts from 0 to `target` using RAF once `active` turns true.
 * Returns the final value immediately under `prefers-reduced-motion`.
 */
export function useCountUp(target: number, active: boolean, duration = 650): number {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (prefersReducedMotion() || duration <= 0) {
      setValue(target);
      return;
    }

    let raf = 0;
    const start = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(eased * target));
      if (t < 1) {
        raf = window.requestAnimationFrame(step);
      } else {
        setValue(target);
      }
    };

    raf = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(raf);
  }, [active, duration, target]);

  return active ? value : 0;
}

