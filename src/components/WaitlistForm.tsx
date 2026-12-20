import { AnimatePresence, m } from "motion/react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

import { Magnetic } from "./motion/Magnetic";
import { PixelButton } from "./PixelButton";
import { useReducedMotionPref } from "@/hooks/useInView";
import { captureFirstTouchAttribution, getFirstTouchAttribution } from "@/lib/attribution";
import {
  EMAIL_ERROR,
  isValidEmail,
  submitWaitlist,
  submitWaitlistAttribution,
  toCtaLocation,
} from "@/lib/waitlist";
import { cn } from "@/lib/utils";

const OFFER = {
  line: "Founding members get invited first and get a guided company-context setup.",
  firstInviteDate: "", // leave empty until decided; if empty, render nothing about timing
};

const HEARD_FROM_OPTIONS = [
  "LinkedIn",
  "X",
  "Friend or colleague",
  "Claude/Anthropic community",
  "Search",
  "Other",
] as const;

type Props = {
  /** Which form this is: stacked in the hero, one inline box in the closing band. */
  source: "hero" | "footer";
  cta?: string;
  note?: ReactNode;
};

type Status = "idle" | "loading" | "success";

function AnimatedCheck({ reduced }: { reduced: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className="size-4 shrink-0 text-pink"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="square"
      aria-hidden="true"
    >
      <m.path
        d="M3 8.5 L6.5 12 L13 4.5"
        initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: reduced ? 0 : 0.42, delay: reduced ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

export function WaitlistForm({ source, cta = "Join the waitlist", note }: Props) {
  const inline = source === "footer";
  const reduced = useReducedMotionPref();
  const [email, setEmail] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [shakeKey, setShakeKey] = useState(0);
  const [status, setStatus] = useState<Status>("idle");
  const [heardFromSending, setHeardFromSending] = useState(false);
  const [heardFromDone, setHeardFromDone] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const inputId = `waitlist-email-${source}`;
  const errorId = `waitlist-error-${source}`;

  const inviteDate = OFFER.firstInviteDate.trim();
  const offerCopy = inviteDate ? `${OFFER.line} First invites: ${inviteDate}.` : OFFER.line;

  useEffect(() => {
    captureFirstTouchAttribution();
  }, []);

  useEffect(() => {
    if (status === "success") successRef.current?.focus({ preventScroll: true });
  }, [status]);

  function triggerError(message: string) {
    setError(message);
    setShakeKey((k) => k + 1);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status !== "idle") return;
    if (!isValidEmail(email)) {
      triggerError(EMAIL_ERROR);
      inputRef.current?.focus();
      return;
    }
    setError(null);
    setStatus("loading");
    const attribution = getFirstTouchAttribution();
    const cta_location = toCtaLocation(source);
    try {
      // A duplicate address resolves the same way: never reveal it was already on the list.
      await submitWaitlist(email, source, attribution);
      setSubmittedEmail(email.trim().toLowerCase());
      setStatus("success");
      window.__lovableEvents?.track?.("project.waitlist_submit", {
        source,
        cta_location,
        ...attribution,
      });
    } catch {
      setStatus("idle");
      triggerError("That didn’t go through. Please try again.");
    }
  }

  async function handleHeardFromSelect(option: string) {
    if (heardFromSending || heardFromDone) return;
    setHeardFromSending(true);
    try {
      await submitWaitlistAttribution(submittedEmail || email, option, source);
      window.__lovableEvents?.track?.("project.waitlist_attribution", {
        source,
        cta_location: toCtaLocation(source),
        how_did_you_hear: option,
      });
    } finally {
      setHeardFromSending(false);
      setHeardFromDone(true);
    }
  }

  function handleBlur() {
    if (email.trim() === "") return;
    setError(isValidEmail(email) ? null : EMAIL_ERROR);
  }

  const loading = status === "loading";
  const ring = error
    ? "bg-orange shadow-[0_0_0_1px_rgba(255,107,44,0.35)]"
    : "bg-transparent focus-within:bg-pink focus-within:shadow-[0_0_0_3px_rgba(255,94,169,0.22)]";

  return (
    <div className="w-full text-left">
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <m.div
            key="success"
            ref={successRef}
            tabIndex={-1}
            role="status"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0.2 : 0.34, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "clip-step flex flex-col justify-center bg-cream px-6 py-5 text-ink outline-hidden",
              inline
                ? "min-h-[152px] sm:min-h-[96px] sm:items-center sm:text-center"
                : "min-h-[144px]",
            )}
          >
            <p className="label-mono flex items-center gap-2 text-ink/75">
              <AnimatedCheck reduced={reduced} />
              You’re on the list
            </p>
            <p className="mt-2 font-display text-[22px] leading-[28px] font-medium">
              Thanks — we’ll email you when your invite is ready
            </p>

            {heardFromDone ? (
              <p className="mt-4 font-mono text-[12px] leading-[16px] tracking-[0.02em] text-ink/75">
                Thanks
              </p>
            ) : (
              <div
                className={cn(
                  "mt-4 border-t border-ink/15 pt-4",
                  inline && "w-full sm:flex sm:flex-col sm:items-center",
                )}
              >
                <p className="font-mono text-[12px] leading-[18px] tracking-[0.04em] text-ink/75">
                  How did you hear about us?
                </p>
                <div className={cn("mt-2.5 flex flex-wrap gap-2", inline && "sm:justify-center")}>
                  {HEARD_FROM_OPTIONS.map((option) => (
                    <button
                      key={option}
                      type="button"
                      disabled={heardFromSending}
                      onClick={() => handleHeardFromSelect(option)}
                      className="cursor-pointer border border-ink/25 bg-cream-2/70 px-2.5 py-1.5 font-mono text-[11px] leading-[15px] tracking-[0.04em] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-cream disabled:opacity-60"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </m.div>
        ) : (
          <m.form
            key="form"
            noValidate
            onSubmit={handleSubmit}
            initial={false}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
          >
            <label htmlFor={inputId} className="sr-only">
              Work email
            </label>
            <div key={shakeKey} className={cn(shakeKey > 0 && error && "error-shake")}>
              {inline ? (
                <div
                  className={cn(
                    "clip-step p-[2px] transition-[background-color,box-shadow] duration-200",
                    ring,
                  )}
                >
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
                    <Magnetic max={8}>
                      <PixelButton type="submit" size="lg" loading={loading} className="w-full sm:h-[72px] sm:w-auto">
                        {loading ? "Adding you…" : cta}
                      </PixelButton>
                    </Magnetic>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  <div
                    className={cn(
                      "clip-step p-[2px] transition-[background-color,box-shadow] duration-200",
                      ring,
                    )}
                  >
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
            </div>
          </m.form>
        )}
      </AnimatePresence>

      <div className={cn("mt-4 min-h-4", inline && "sm:text-center")}>
        <p
          id={errorId}
          aria-live="polite"
          className={cn(
            "font-mono text-[12px] leading-[16px] tracking-[0.02em] text-orange",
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
        {!error ? (
          <div className="space-y-1 font-mono text-[12px] leading-[16px] tracking-[0.02em] text-cream/75">
            <p>{offerCopy}</p>
            {note ? <p>{note}</p> : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
