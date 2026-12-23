import { useEffect, useState } from "react";

import { PanelCrosshairs } from "@/components/Crosshair";
import { DotArt, type DotArtVariant } from "@/components/DotArt";

export type FeatureItem = {
  label: string;
  art: DotArtVariant;
};

type FeaturePanelProps = {
  imageSrc: string;
  imageAlt: string;
  title: string;
  caption: string;
  captionTone: "mist" | "warm";
  items: readonly FeatureItem[];
  groupId: string;
};

const CYCLE_INTERVAL_MS = 1000;

export function FeaturePanel({
  imageSrc,
  imageAlt,
  title,
  caption,
  captionTone,
  items,
  groupId,
}: FeaturePanelProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isFocusWithin, setIsFocusWithin] = useState(false);
  const [resetTick, setResetTick] = useState(0);
  const current = items[selectedIndex] ?? items[0]!;

  useEffect(() => {
    if (items.length <= 1 || isFocusWithin) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setSelectedIndex((prev) => (prev + 1) % items.length);
    }, CYCLE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [items.length, isFocusWithin, resetTick]);

  function handleSelect(idx: number) {
    setSelectedIndex(idx);
    setResetTick((tick) => tick + 1);
  }

  return (
    <article className="flex flex-col">
      {/* Scenic backdrop with inset pale card and amber corner crosshairs */}
      <div className="relative overflow-hidden p-6 sm:p-9">
        <img
          src={imageSrc}
          alt={imageAlt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="relative mx-auto flex min-h-[340px] flex-col justify-between bg-paper p-6 sm:min-h-[388px] sm:p-8">
          <PanelCrosshairs />

          {/* Dot-matrix drawing updating with the selected item */}
          <div className="flex min-h-[168px] flex-1 items-center justify-center py-2">
            <div key={current.art} className="dot-art-swap">
              <DotArt
                variant={current.art}
                color="#1450DC"
                cellSize={6}
                className="h-auto max-w-[196px]"
              />
            </div>
          </div>

          {/* Interactive bracket selector list */}
          <div
            role="radiogroup"
            aria-label={title}
            onFocusCapture={() => setIsFocusWithin(true)}
            onBlurCapture={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setIsFocusWithin(false);
              }
            }}
            className="mt-4 flex flex-col"
          >
            {items.map((item, idx) => {
              const selected = idx === selectedIndex;
              return (
                <button
                  key={item.label}
                  id={`${groupId}-option-${idx}`}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => handleSelect(idx)}
                  className={`flex min-h-[44px] w-full cursor-pointer items-center gap-3 text-left font-sans text-[16px] leading-[22px] transition-colors ${
                    selected ? "font-medium text-ink" : "font-normal text-slate hover:text-ink"
                  }`}
                >
                  {/* Bracket selector: two vertical lines flanking optional blue square */}
                  <span
                    aria-hidden="true"
                    className="inline-flex h-[18px] w-[18px] shrink-0 items-center justify-between"
                  >
                    <span className={`h-full w-px ${selected ? "bg-ink" : "bg-sky"}`} />
                    <span
                      className={`bracket-square size-[8px] bg-blue ${
                        selected ? "scale-100 opacity-100" : "scale-0 opacity-0"
                      }`}
                    />
                    <span className={`h-full w-px ${selected ? "bg-ink" : "bg-sky"}`} />
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Caption block with perforated bottom edge */}
      <div className="flex flex-1 flex-col">
        <div
          className={`flex-1 px-6 pt-7 pb-6 sm:px-8 ${
            captionTone === "mist" ? "bg-mist" : "bg-wash-top"
          }`}
        >
          <h3 className="type-card-title text-ink">{title}</h3>
          <p className="type-small mt-2.5 text-slate">{caption}</p>
        </div>
        <div
          aria-hidden="true"
          className={`perforated-edge ${
            captionTone === "mist" ? "perforated-edge-mist" : "perforated-edge-warm"
          }`}
        />
      </div>
    </article>
  );
}
