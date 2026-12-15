import { Logo } from "./PixelMark";
import { PixelButton } from "./PixelButton";
import { prefersReducedMotion } from "@/hooks/useInView";

const LINKS = [
  { href: "#what", label: "What is Outpost" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#how", label: "How it works" },
  { href: "#founder", label: "Founder" },
];

// Scrolls to the hero email field and focuses it; falls back to the closing form.
function goToHeroField() {
  const field = document.getElementById("waitlist-email-hero");
  const behavior = prefersReducedMotion() ? "auto" : "smooth";
  if (field) {
    field.scrollIntoView({ behavior, block: "center" });
    field.focus({ preventScroll: true });
    return;
  }
  document.getElementById("waitlist")?.scrollIntoView({ behavior });
}

export function SiteNav() {
  return (
    <header className="relative z-10">
      <div className="wrap flex h-[76px] items-center md:h-[92px]">
        <a href="#top" aria-label="Outpost, back to top" className="shrink-0">
          <Logo size={34} className="md:hidden" />
          <Logo size={40} className="hidden md:inline-flex" />
        </a>
        <nav aria-label="Sections" className="ml-16 hidden gap-10 lg:flex xl:ml-[150px]">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[18px] text-cream/70 transition-colors hover:text-cream"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <PixelButton
          variant="cream"
          onClick={goToHeroField}
          className="ml-auto h-11 gap-3 px-4 text-[15px] md:h-[54px] md:gap-4 md:px-6 md:text-[18px]"
        >
          Join the waitlist
        </PixelButton>
      </div>
    </header>
  );
}
