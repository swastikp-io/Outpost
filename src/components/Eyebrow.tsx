import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("label-mono flex items-center gap-3.5", className)}>
      <span aria-hidden="true" className="size-2.5 shrink-0 bg-pink" />
      <span>{children}</span>
    </p>
  );
}
