import { Logo } from "@/components/PixelMark";

const COLUMNS = [
  {
    heading: "Product",
    links: [
      { label: "What is Outpost", href: "#what" },
      { label: "Capabilities", href: "#capabilities" },
      { label: "How it works", href: "#how" },
      { label: "Join the waitlist", href: "#waitlist" },
    ],
  },
  {
    heading: "Social",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/company/outpostgtm" },
      { label: "X", href: "https://x.com/_swastik0x" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="flex min-h-screen flex-col justify-between bg-ink text-cream">
      <div className="w-full px-5 pt-16 md:px-10 md:pt-20 xl:px-[100px]">
        <div className="grid gap-12 lg:grid-cols-[32%_minmax(0,1fr)]">
          <div>
            <Logo size={42} />
            <p className="mt-5 max-w-[330px] text-[17px] leading-[28px] text-cream/70">
              One shared outpost for your entire GTM function, built for Claude Desktop
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10">
            {COLUMNS.map((column) => (
              <nav key={column.heading} aria-label={column.heading}>
                <p className="label-mono text-orange">{column.heading}</p>
                <ul className="mt-6 space-y-3 text-[17px] leading-[24px]">
                  {column.links.map((link) => {
                    const isExternal = link.href.startsWith("http");
                    return (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          target={isExternal ? "_blank" : undefined}
                          rel={isExternal ? "noopener noreferrer" : undefined}
                          className="text-cream/85 transition-colors hover:text-cream"
                        >
                          {link.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            ))}
          </div>
        </div>
      </div>

      {/* Dithered wordmark, rendered once to SVG (public/outpost-wordmark.svg). */}
      <div className="w-full px-5 pt-16 pb-6 md:px-10 md:pt-24 md:pb-10 xl:px-[100px]">
        <img
          src="/outpost-wordmark.svg"
          alt=""
          aria-hidden="true"
          width={1240}
          height={322}
          loading="lazy"
          decoding="async"
          className="h-auto w-full"
        />
      </div>
    </footer>
  );
}
