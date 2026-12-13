import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  variant?: "orange" | "cream";
  size?: "sm" | "md" | "lg";
  block?: boolean;
  loading?: boolean;
  href?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  className?: string;
};

const SIZES = {
  sm: "h-11 gap-3 px-4 text-[15px]",
  md: "h-[54px] gap-4 px-6 text-[18px]",
  lg: "h-16 gap-5 px-8 text-[19px]",
} as const;

const FILLS = {
  orange: "bg-orange group-hover:bg-orange-hover",
  cream: "bg-cream group-hover:bg-cream-2",
} as const;

// Stepped-corner button. The fill is a clipped layer so the focus ring on the
// button itself is never cut off by the clip-path.
export function PixelButton({
  children,
  variant = "orange",
  size = "md",
  block = false,
  loading = false,
  href,
  type = "button",
  onClick,
  className,
}: Props) {
  const classes = cn(
    "group relative inline-flex shrink-0 cursor-pointer items-center justify-between font-medium text-ink select-none",
    SIZES[size],
    block && "flex w-full",
    className,
  );
  const inner = (
    <>
      <span
        aria-hidden="true"
        className={cn("clip-step absolute inset-0 transition-colors duration-150", FILLS[variant])}
      />
      <span className="relative whitespace-nowrap">{children}</span>
      <span
        aria-hidden="true"
        className={cn(
          "relative size-[7px] shrink-0 bg-ink transition-transform duration-150 group-hover:translate-x-[3px]",
          loading && "sq-pulse",
        )}
      />
    </>
  );

  if (href !== undefined) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {inner}
      </a>
    );
  }
  return (
    <button type={type} className={classes} onClick={onClick} aria-busy={loading || undefined}>
      {inner}
    </button>
  );
}
