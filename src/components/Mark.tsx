type MarkProps = {
  size?: number;
  className?: string;
};

export const OUTPOST_MARK_PATH =
  "M0 0h5v2H2v3H0zM12 0v5h-2V2H7V0zM0 12V7h2v3h3v2zM12 12H7v-2h3V7h2zM4 4h4v4H4z";

export function OutpostMark({ size = 20, className }: MarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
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
      <OutpostMark size={22} className={isBlueBg ? "text-paper" : "text-blue"} />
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
