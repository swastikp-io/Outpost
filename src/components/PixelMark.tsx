import { cn } from "@/lib/utils";

// Logo mark: 5x5 pixel flag on a post.
export function PixelMark({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 5 5"
      width={size}
      height={size}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
    >
      <rect x="0" y="0" width="1" height="5" fill="currentColor" />
      <rect x="1" y="0" width="3" height="3" className="fill-pink" />
      <rect x="4" y="1" width="1" height="1" className="fill-pink" />
    </svg>
  );
}

export function Logo({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3 text-cream", className)}>
      <PixelMark size={size} />
      <span
        className="font-display font-medium tracking-[-0.03em]"
        style={{ fontSize: size * 0.78, lineHeight: 1 }}
      >
        Outpost
      </span>
    </span>
  );
}
