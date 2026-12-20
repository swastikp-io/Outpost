import type { HTMLAttributes, ReactNode } from "react";

import { useMouseSpotlight } from "@/hooks/useMouseSpotlight";
import { cn } from "@/lib/utils";

type Props = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  variant?: "dark" | "light";
  /** Optional subtle radial glow tracking the cursor inside the card. */
  glow?: boolean;
};

/**
 * Wraps a surface/card with CSS-variable (--mx/--my) spotlight glow & border.
 * Zero React re-renders per mouse move; hover effects disabled on touch devices.
 */
export function SpotlightCard({
  children,
  variant = "dark",
  glow = true,
  className,
  ...rest
}: Props) {
  const ref = useMouseSpotlight<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={cn(
        "spotlight-surface relative",
        variant === "light" ? "spotlight-light" : "spotlight-dark",
        glow && "spotlight-glow",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

