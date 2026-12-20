import { useEffect, useRef, type ReactNode } from "react";

import { isHoverCapable, prefersReducedMotion } from "@/hooks/useInView";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  /** Maximum pull distance in px. Default 8px. */
  max?: number;
  className?: string;
};

/**
 * Magnetic hover pull toward the cursor, capped at `max` px (no React re-renders).
 * Disabled automatically on touch devices and under prefers-reduced-motion.
 */
export function Magnetic({ children, max = 8, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !isHoverCapable() || prefersReducedMotion()) return;

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = Math.max(-1, Math.min(1, (event.clientX - cx) / (rect.width / 2 || 1)));
      const dy = Math.max(-1, Math.min(1, (event.clientY - cy) / (rect.height / 2 || 1)));
      el.style.transform = `translate3d(${(dx * max).toFixed(2)}px, ${(dy * max).toFixed(2)}px, 0)`;
    };

    const handleLeave = () => {
      el.style.transform = "translate3d(0, 0, 0)";
    };

    el.addEventListener("pointermove", handleMove, { passive: true });
    el.addEventListener("pointerleave", handleLeave, { passive: true });
    return () => {
      el.removeEventListener("pointermove", handleMove);
      el.removeEventListener("pointerleave", handleLeave);
    };
  }, [max]);

  return (
    <div
      ref={ref}
      style={{
        transition: "transform 260ms cubic-bezier(0.22, 1, 0.36, 1)",
        willChange: "transform",
      }}
      className={cn("inline-flex shrink-0", className)}
    >
      {children}
    </div>
  );
}

