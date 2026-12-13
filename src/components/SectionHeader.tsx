import type { ReactNode } from "react";

import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  body: string;
  tone?: "dark" | "light";
  titleClassName?: string;
};

// Header pattern for every section: optional eyebrow + H2 left, 420px paragraph right, bottom-aligned.
export function SectionHeader({ eyebrow, title, body, tone = "dark", titleClassName }: Props) {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-end lg:gap-16">
      <Reveal>
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h2
          className={cn(
            eyebrow && "mt-6",
            "font-display text-h2-sm font-medium md:text-h2-md 2xl:text-h2",
            titleClassName,
          )}
        >
          {title}
        </h2>
      </Reveal>
      <Reveal delay={60}>
        <p
          className={cn(
            "max-w-[520px] text-body lg:pb-2",
            tone === "dark" ? "text-cream/75" : "text-ink/75",
          )}
        >
          {body}
        </p>
      </Reveal>
    </div>
  );
}
