import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

import { PixelButton } from "./PixelButton";
import { EMAIL_ERROR, isValidEmail, submitWaitlist } from "@/lib/waitlist";
import { cn } from "@/lib/utils";

type Props = {
  /** Which form this is: stacked in the hero, one inline box in the closing band. */
  source: "hero" | "footer";
  cta?: string;
  note?: ReactNode;
};

type Status = "idle" | "loading" | "success";

export function WaitlistForm({ source, cta = "Join the waitlist", note }: Props) {
  const inline = source === "footer";
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const inputRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const inputId = `waitlist-email-${source}`;
  const errorId = `waitlist-error-${source}`;

  useEffect(() => {
    if (status === "success") successRef.current?.focus({ preventScroll: true });
  }, [status]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status !== "idle") return;
    if (!isValidEmail(email)) {
      setError(EMAIL_ERROR);
      inputRef.current?.focus();
      return;
    }
    setError(null);
    setStatus("loading");
    try {
      // A duplicate address resolves the same way: never reveal it was already on the list.
      await submitWaitlist(email, source);
      setStatus("success");
      window.__lovableEvents?.track?.("project.waitlist_submit", { source });
    } catch {
      setStatus("idle");
      setError("That didn’t go through. Please try again.");
    }
  }

  function handleBlur() {
    if (email.trim() === "") return;
    setError(isValidEmail(email) ? null : EMAIL_ERROR);
  }

  const loading = status === "loading";
  const ring = error ? "bg-orange" : "bg-transparent focus-within:bg-pink";

  return (
    <div className="w-full text-left">
      {status === "success" ? (
        <div
          ref={successRef}
          tabIndex={-1}
          role="status"
          className={cn(
            "clip-step flex flex-col justify-center bg-cream px-6 py-5 text-ink outline-hidden",
            inline ? "min-h-[152px] sm:min-h-[96px] sm:items-center sm:text-center" : "min-h-[144px]",
          )}
        >
          <p className="label-mono flex items-center gap-2.5 text-ink/75">
            <span aria-hidden="true" className="size-2 bg-pink" />
            You’re on the list
          </p>
          <p className="mt-2 font-display text-[22px] leading-[26px] font-medium tracking-[-0.02em]">
            Thanks. We’ll email you when your invite is ready.
          </p>
        </div>
      ) : (
        <form noValidate onSubmit={handleSubmit}>
          <label htmlFor={inputId} className="sr-only">
            Work email
          </label>
          {inline ? (
            <div className={cn("clip-step p-[2px] transition-colors", ring)}>
              <div className="clip-step flex flex-col gap-2 bg-cream p-2 sm:flex-row">
                <input
                  ref={inputRef}
                  id={inputId}
                  type="email"
                  name="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder="you@company.com"
                  value={email}
                  readOnly={loading}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={errorId}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={handleBlur}
                  className="h-14 min-w-0 flex-1 bg-transparent px-5 text-[20px] text-ink outline-hidden placeholder:text-ink/65 sm:h-[72px]"
                />
                <PixelButton type="submit" size="lg" loading={loading} className="sm:h-[72px]">
                  {loading ? "Adding you…" : cta}
                </PixelButton>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <div className={cn("clip-step p-[2px] transition-colors", ring)}>
                <div className="clip-step bg-cream">
                  <input
                    ref={inputRef}
                    id={inputId}
                    type="email"
                    name="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="you@company.com"
                    value={email}
                    readOnly={loading}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={errorId}
                    onChange={(e) => setEmail(e.target.value)}
                    onBlur={handleBlur}
                    className="h-[60px] w-full bg-transparent px-5 text-[18px] text-ink outline-hidden placeholder:text-ink/65"
                  />
                </div>
              </div>
              <PixelButton type="submit" size="lg" block loading={loading}>
                {loading ? "Adding you…" : cta}
              </PixelButton>
            </div>
          )}
        </form>
      )}

      <div className={cn("mt-4 min-h-[18px]", inline && "sm:text-center")}>
        <p
          id={errorId}
          aria-live="polite"
          className={cn(
            "font-mono text-[12px] leading-[18px] tracking-[0.06em] text-orange",
            !error && "sr-only",
          )}
        >
          {error ? (
            <>
              <span aria-hidden="true" className="mr-2 inline-block size-[7px] bg-orange" />
              {error}
            </>
          ) : null}
        </p>
        {!error && note ? (
          <p className="font-mono text-[12px] leading-[18px] tracking-[0.06em] text-cream/75">
            {note}
          </p>
        ) : null}
      </div>
    </div>
  );
}
