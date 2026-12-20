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
  sm: "h-11 gap-3 px-4 text-[16px]",
  md: "h-14 gap-4 px-6 text-[18px]",
  lg: "h-16 gap-5 px-8 text-[19px]",
} as const;

const FILLS = {
  orange: "bg-orange [@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-orange-hover",
  cream: "bg-cream [@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-cream-2",
} as const;

// Stepped-corner button. The fill is a clipped layer so the focus ring on the
// button itself is never cut off by the clip-path. Includes subtle hover arrow
// slide (fine pointers only) and crisp press-scale on click.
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
    "group relative inline-flex shrink-0 cursor-pointer items-center justify-between font-medium text-ink select-none transition-transform duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.975]",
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
          "relative flex size-[10px] shrink-0 items-center justify-center transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-[3px]",
          loading && "sq-pulse",
        )}
      >
        {loading ? (
          <span className="size-[7px] bg-ink" />
        ) : (
          <span className="size-[7px] bg-ink" />
        )}
      </span>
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
