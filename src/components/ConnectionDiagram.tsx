import { OutpostMark } from "@/components/Mark";

/**
 * Architectural 12x3 grid diagram: Dashboard — Outpost mark — Claude ("through MCP").
 * Matches PDF p.11; collapses cleanly to a vertical stack on mobile.
 */
export function ConnectionDiagram() {
  return (
    <div className="w-full" aria-hidden="true">
      {/* Desktop / Tablet horizontal grid diagram */}
      <div className="relative hidden h-[216px] w-full overflow-hidden border border-rule bg-paper md:block">
        {/* Background 12x3 architectural grid */}
        <div
          className="absolute inset-0 grid grid-cols-12 grid-rows-3"
          style={{ pointerEvents: "none" }}
        >
          {Array.from({ length: 36 }).map((_, i) => {
            const col = i % 12;
            const row = Math.floor(i / 12);
            return (
              <div
                key={i}
                className={`${col < 11 ? "border-r border-rule" : ""} ${
                  row < 2 ? "border-b border-rule" : ""
                }`}
              />
            );
          })}
        </div>

        {/* Dashed horizontal connector line */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
        >
          <line
            x1="15%"
            y1="50%"
            x2="85%"
            y2="50%"
            stroke="#5D84DF"
            strokeWidth="1.25"
            strokeDasharray="5 5"
          />
        </svg>

        {/* Centered node row */}
        <div className="relative z-10 grid h-full grid-cols-12 items-center">
          {/* Left node: Dashboard */}
          <div className="col-span-3 flex justify-center">
            <div className="flex h-[56px] w-[156px] items-center justify-center border border-[#4E77DB] bg-paper font-sans text-[16px] font-medium text-ink">
              Dashboard
            </div>
          </div>

          {/* Left connector spacer */}
          <div className="col-span-2" />

          {/* Center tile: Outpost mark in mist square */}
          <div className="col-span-2 flex justify-center">
            <div className="flex size-[128px] items-center justify-center bg-mist text-blue">
              <OutpostMark size={56} />
            </div>
          </div>

          {/* Right connector spacer with "through MCP" label */}
          <div className="col-span-2 flex h-full flex-col justify-center pb-10 pl-3">
            <span className="font-sans text-[13px] leading-[18px] text-slate">through MCP</span>
          </div>

          {/* Right node: Claude */}
          <div className="col-span-3 flex justify-center">
            <div className="flex h-[56px] w-[156px] items-center justify-center border border-[#4E77DB] bg-paper font-sans text-[16px] font-medium text-ink">
              Claude
            </div>
          </div>
        </div>
      </div>

      {/* Mobile vertical layout */}
      <div className="flex flex-col items-center border border-rule bg-paper px-6 py-10 md:hidden">
        <div className="flex h-[52px] w-[176px] items-center justify-center border border-[#4E77DB] bg-paper font-sans text-[16px] font-medium text-ink">
          Dashboard
        </div>

        <div className="h-10 w-px border-l border-dashed border-[#5D84DF]" />

        <div className="flex size-[96px] items-center justify-center bg-mist text-blue">
          <OutpostMark size={44} />
        </div>

        <div className="relative flex h-12 items-center justify-center">
          <div className="h-full w-px border-l border-dashed border-[#5D84DF]" />
          <span className="absolute left-3 font-sans text-[13px] whitespace-nowrap text-slate">
            through MCP
          </span>
        </div>

        <div className="flex h-[52px] w-[176px] items-center justify-center border border-[#4E77DB] bg-paper font-sans text-[16px] font-medium text-ink">
          Claude
        </div>
      </div>
    </div>
  );
}
