import { MockLabel } from "./parts";
import { PixelMark } from "@/components/PixelMark";
import { cn } from "@/lib/utils";

const NAV = ["Intelligence", "Company context", "Memory", "LinkedIn library", "X library", "Analytics"];

const CARDS = [
  { label: "Positioning · Approved", body: "Evaluation infrastructure for AI teams who ship weekly." },
  { label: "Competitors", body: "Gaugeline · Evalbase · Tracewell", accent: true },
  { label: "ICP", body: "Heads of ML at Series A–C AI companies, 20–200 engineers." },
  { label: "Brand voice", body: "Direct · Technical · Dry" },
];

const DECISIONS = [
  { date: "Dec 9", text: "Lead with regression safety" },
  { date: "Dec 2", text: "LinkedIn series approved for CTOs" },
  { date: "Nov 21", text: "Drop the “observability” framing" },
];

// Surface A: the Outpost dashboard, with fictional Lumen Labs data.
export function DashboardWindow({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col overflow-hidden border border-line bg-ink-deep text-cream", className)}>
      <div className="border-b border-line px-4 py-2.5 font-mono text-[12px] leading-[16px] text-cream/70">
        app.outpost — Lumen Labs
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-[132px_minmax(0,1fr)] sm:grid-cols-[164px_minmax(0,1fr)]">
        <div className="border-r border-line p-3.5">
          <div className="flex items-center gap-2.5 px-1 py-2 text-[17px]">
            <PixelMark size={18} />
            Outpost
          </div>
          <ul className="mt-2 space-y-0.5 text-[13.5px] leading-[18px]">
            {NAV.map((item, i) => (
              <li
                key={item}
                className={cn("px-2 py-1", i === 0 ? "bg-line text-cream" : "text-cream/70")}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 p-4">
          <MockLabel>Company intelligence</MockLabel>
          <p className="mt-1 text-[21px] leading-[26px] tracking-[-0.01em]">Lumen Labs</p>
          <div className="mt-3 grid gap-2.5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            {CARDS.map((card) => (
              <div key={card.label} className="border border-line p-3">
                <MockLabel className={card.accent ? "text-orange" : undefined}>{card.label}</MockLabel>
                <p className="mt-2 text-[14.5px] leading-[19px]">{card.body}</p>
              </div>
            ))}
          </div>
          <MockLabel className="mt-5">Recent decisions</MockLabel>
          <ul className="mt-2 text-[13.5px] leading-[18px]">
            {DECISIONS.map((d) => (
              <li key={d.date} className="flex gap-3 border-t border-line py-2">
                <span className="w-12 shrink-0 font-mono text-[11px] text-cream/65">{d.date}</span>
                <span className="min-w-0">{d.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
