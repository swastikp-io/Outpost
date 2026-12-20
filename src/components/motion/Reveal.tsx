import { m, type HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";

import { useReducedMotionPref } from "@/hooks/useInView";

type RevealTag = "div" | "li" | "p" | "section" | "article";

type Props = {
  children: ReactNode;
  as?: RevealTag;
  /** Delay before starting, in ms (matches legacy prop). */
  delay?: number;
  /** Optional stagger index multiplier; adds `stagger` ms when combined with `delay` or used as a parent list. */
  stagger?: number;
  /** Set true on above-the-fold elements so they animate on mount instead of waiting for IntersectionObserver. */
  immediate?: boolean;
  className?: string;
};

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const TAG_MAP = {
  div: m.div,
  li: m.li,
  p: m.p,
  section: m.section,
  article: m.article,
} as const;

/**
 * Reusable scroll reveal wrapper: fade + 16px rise, 0.5s ease-out, triggers once at ~20% in view.
 * Under prefers-reduced-motion: keeps only a simple opacity fade with no vertical travel.
 */
export function Reveal({
  children,
  as = "div",
  delay = 0,
  stagger = 0,
  immediate = false,
  className,
}: Props) {
  const reduced = useReducedMotionPref();
  const Component = TAG_MAP[as] as typeof m.div;
  const totalDelay = (delay + stagger) / 1000;

  const sharedProps: HTMLMotionProps<"div"> = {
    className,
    transition: {
      duration: reduced ? 0.25 : 0.5,
      delay: reduced ? 0 : totalDelay,
      ease: EASE_OUT,
    },
  };

  if (immediate) {
    return (
      <Component
        {...sharedProps}
        initial={{ opacity: 0.001, y: reduced ? 0 : 16 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {children}
      </Component>
    );
  }

  return (
    <Component
      {...sharedProps}
      initial={{ opacity: 0, y: reduced ? 0 : 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
    >
      {children}
    </Component>
  );
}

