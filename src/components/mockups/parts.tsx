import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

// Small pieces shared by the hero windows and the How it works mini screens.
// All data is fictional (Lumen Labs).

export function MockLabel({
  children,
  className,
}: {
  children: ReactNode;
  className?: string | undefined;
}) {
  return (
    <p
      className={cn(
        "font-mono text-[11px] leading-[16px] tracking-[0.02em] text-cream/65",
        className,
      )}
    >
      {children}
    </p>
  );
}

export function MockField({
  label,
  children,
  highlight = false,
  mono = false,
}: {
  label: string;
  children: ReactNode;
  highlight?: boolean;
  mono?: boolean;
}) {
  return (
    <div>
      <MockLabel>{label}</MockLabel>
      <div
        className={cn(
          "mt-1.5 border px-3 py-2.5 text-[14px] leading-[20px] text-cream",
          highlight ? "border-pink" : "border-line",
          mono && "font-mono text-[12px]",
        )}
      >
        {children}
      </div>
    </div>
  );
}

export function MockChip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 bg-line px-2.5 py-1.5 font-mono text-[12px] leading-[14px] text-cream">
      <span aria-hidden="true" className="size-[5px] bg-orange" />
      {children}
    </span>
  );
}

export function ToolRow({ name, done = true }: { name: string; done?: boolean }) {
  return (
    <div
      className={cn(
        "flex items-center gap-2.5 border border-ink/25 bg-white/70 px-3 py-2 font-mono text-[12px] leading-[16px] text-ink transition-opacity duration-200",
        !done && "opacity-45",
      )}
    >
      <span aria-hidden="true" className="size-[7px] shrink-0 bg-orange" />
      <span className="min-w-0 flex-1 truncate">{name}</span>
      <span aria-hidden="true" className={cn("shrink-0 text-ink", !done && "invisible")}>
        ✓
      </span>
    </div>
  );
}

export function UserBubble({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("ml-auto bg-cream-2 px-3.5 py-2.5 text-[14px] leading-[19px] text-ink", className)}>
      {children}
    </div>
  );
}

export function MemoryItem({ children, accent = false }: { children: ReactNode; accent?: boolean }) {
  return (
    <div
      className={cn(
        "border-l-2 bg-ink-2 px-3 py-2.5 text-[14px] leading-[18px] text-cream",
        accent ? "border-pink" : "border-line",
      )}
    >
      {children}
    </div>
  );
}
