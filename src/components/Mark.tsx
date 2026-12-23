type MarkVariant = "solid" | "white-split" | "duo";

type MarkProps = {
  size?: number;
  variant?: MarkVariant;
  className?: string;
};

/** Exact 5x5 geometric Outpost flag mark (flush single-color variant). */
export const OUTPOST_MARK_PATH = "M0 0h4v1h1v1H4v1H1v2H0z";

export function OutpostMark({ size = 20, variant = "solid", className }: MarkProps) {
  if (variant === "duo") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 5 5"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        {/* White pole */}
        <rect x="0" y="0" width="1" height="5" fill="#FFFFFF" />
        {/* Blue flag body + tip */}
        <path d="M1 0h3v1h1v1H4v1H1z" fill="#1450DC" />
      </svg>
    );
  }

  if (variant === "white-split") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 50 50"
        fill="currentColor"
        aria-hidden="true"
        className={className}
      >
        {/* Pole with crisp hairline gap matching the white-on-dark logo asset */}
        <rect x="0" y="0" width="9.5" height="50" />
        <path d="M11 0h29v10h10v10H40v10H11z" />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 5 5"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d={OUTPOST_MARK_PATH} />
    </svg>
  );
}

type LockupProps = {
  tone?: "light" | "blue";
  className?: string;
};

export function OutpostLockup({ tone = "light", className }: LockupProps) {
  const isBlueBg = tone === "blue";
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className ?? ""}`}>
      <OutpostMark
        size={22}
        variant={isBlueBg ? "white-split" : "solid"}
        className={isBlueBg ? "text-paper" : "text-blue"}
      />
      <span
        className={`font-sans text-[21px] leading-none font-semibold tracking-[-0.02em] lowercase ${
          isBlueBg ? "text-paper" : "text-ink"
        }`}
      >
        outpost
      </span>
    </span>
  );
}
