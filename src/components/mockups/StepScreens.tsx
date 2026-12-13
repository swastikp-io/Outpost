import { MemoryItem, MockChip, MockField, MockLabel, ToolRow, UserBubble } from "./parts";

// Mini screens for How it works. Same pieces as the hero windows, fictional Lumen Labs data.

export function ContextFormScreen() {
  return (
    <div className="h-full space-y-4 bg-ink-deep p-4">
      <MockField label="One-liner">Evaluation infrastructure for AI teams who ship weekly.</MockField>
      <MockField label="ICP">Heads of ML, Series A–C</MockField>
      <div>
        <MockLabel>Brand voice</MockLabel>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          <MockChip>Direct</MockChip>
          <MockChip>Technical</MockChip>
          <MockChip>Dry</MockChip>
        </div>
      </div>
    </div>
  );
}

export function ConnectorScreen() {
  return (
    <div className="h-full space-y-4 bg-ink-deep p-4">
      <MockField label="Add connector">Outpost</MockField>
      {/* Placeholder endpoint: swap in the real MCP URL before launch. */}
      <MockField label="Remote MCP URL" highlight mono>
        https://mcp.outpost.app
      </MockField>
      <div className="relative inline-flex h-10 items-center gap-4 px-5 text-[15px] font-medium text-ink">
        <span className="clip-step absolute inset-0 bg-orange" />
        <span className="relative">Connect</span>
        <span className="relative size-[7px] bg-ink" />
      </div>
      <p className="flex items-center gap-2 font-mono text-[12px] leading-[16px] text-mint">
        <span className="size-[7px] bg-mint" />
        Connected · 9 capabilities
      </p>
    </div>
  );
}

export function ChatScreen() {
  return (
    <div className="h-full space-y-3.5 bg-cream p-4 text-ink">
      <UserBubble className="max-w-[190px]">
        Draft three LinkedIn posts for our regression-safety angle.
      </UserBubble>
      <ToolRow name="outpost.get_company_context" />
      <p className="text-[14px] leading-[20px]">
        Here are three drafts in your voice, built on your Dec 9 positioning decision…
      </p>
    </div>
  );
}

export function MemoryScreen() {
  return (
    <div className="h-full space-y-2.5 bg-ink-deep p-4">
      <MockLabel className="pb-1">Marketing memory</MockLabel>
      <MemoryItem accent>Decided: lead with “regression safety”.</MemoryItem>
      <MemoryItem>Approved: LinkedIn series, 4 posts for CTOs.</MemoryItem>
      <p className="flex items-center gap-2.5 bg-pink px-3 py-2.5 font-mono text-[11px] leading-[14px] tracking-[0.08em] text-ink uppercase">
        <span className="size-[6px] bg-ink" />
        Memory saved
      </p>
    </div>
  );
}
