import { createElement, type CSSProperties, type ReactNode } from "react";

import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  as?: "div" | "li" | "p";
  delay?: number;
  className?: string;
};

// Fades and rises 16px when it enters the viewport. Pass delay in ms to stagger (60ms steps).
export function Reveal({ children, as = "div", delay = 0, className }: Props) {
  const [ref, inView] = useInView<HTMLElement>();
  return createElement(
    as,
    {
      ref,
      className: cn("reveal", inView && "is-in", className),
      style: { "--reveal-delay": `${delay}ms` } as CSSProperties,
    },
    children,
  );
}
