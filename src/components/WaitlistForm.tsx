import { useEffect, useRef, useState, type FormEvent } from "react";

import { OutpostMark } from "@/components/Mark";
import { captureFirstTouchAttribution, getFirstTouchAttribution } from "@/lib/attribution";
import {
  isValidEmail,
  submitWaitlist,
  submitWaitlistAttribution,
  type WaitlistSource,
} from "@/lib/waitlist";

const ERROR_INVALID_EMAIL = "Enter a full email address, like name@company.com.";
const ERROR_FAILED = "We couldn't save your email. Check your connection and try again.";
const JOINED_MESSAGE = "You're on the list. We'll email you when access opens.";

const HEARD_FROM_OPTIONS = [
  "LinkedIn",
  "X",
  "Friend or colleague",
  "Claude/Anthropic community",
  "Search",
  "Other",
] as const;

type WaitlistFormProps = {
  source: WaitlistSource;
  surface: "blue" | "light";
  idPrefix: string;
};

type FormState = "idle" | "error" | "sending" | "joined" | "failed";

export function WaitlistForm({ source, surface, idPrefix }: WaitlistFormProps) {
  const [email, setEmail] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [state, setState] = useState<FormState>("idle");
  const [heardFromSending, setHeardFromSending] = useState(false);
  const [heardFromDone, setHeardFromDone] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const inputId = `${idPrefix}-email`;
  const feedbackId = `${idPrefix}-feedback`;
  const isBlue = surface === "blue";

  useEffect(() => {
    captureFirstTouchAttribution();
  }, []);

  useEffect(() => {
    if (state === "joined") {
      statusRef.current?.focus({ preventScroll: true });
    }
  }, [state]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending" || state === "joined") return;

    if (!isValidEmail(email)) {
      setState("error");
      inputRef.current?.focus();
      return;
    }

    setState("sending");
    const attribution = getFirstTouchAttribution();

    try {
      await submitWaitlist(email, source, attribution);
      setSubmittedEmail(email.trim().toLowerCase());
      setState("joined");
    } catch {
      // Keep the typed value in the field so the user can retry without retyping.
      setState("failed");
    }
  }

  async function handleHeardFromSelect(option: string) {
    if (heardFromSending || heardFromDone) return;
    setHeardFromSending(true);
    try {
      await submitWaitlistAttribution(submittedEmail || email, option, source);
    } finally {
      setHeardFromSending(false);
      setHeardFromDone(true);
    }
  }

  function handleChange(value: string) {
    setEmail(value);
    if (state === "error" || state === "failed") {
      setState("idle");
    }
  }

  const isError = state === "error";
  const isFailed = state === "failed";
  const isSending = state === "sending";
  const hasInvalidBorder = isError || isFailed;

  if (state === "joined") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className={`w-full border px-5 py-4 text-left outline-offset-2 ${
          isBlue ? "focus-on-blue border-paper bg-paper text-ink" : "border-blue bg-mist text-ink"
        }`}
      >
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="inline-block size-2 shrink-0 bg-blue" />
          <p className="font-sans text-[15px] leading-[22px] font-medium text-ink">
            {JOINED_MESSAGE}
          </p>
        </div>

        <div className="mt-4 border-t border-rule pt-4">
          {heardFromDone ? (
            <p className="font-sans text-[14px] leading-[20px] text-slate">Thanks — saved.</p>
          ) : (
            <>
              <p className="font-sans text-[14px] leading-[20px] font-medium text-ink">
                How did you hear about us?
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {HEARD_FROM_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    disabled={heardFromSending}
                    onClick={() => handleHeardFromSelect(option)}
                    className="min-h-[44px] cursor-pointer border border-rule bg-paper px-3.5 py-2 font-sans text-[14px] leading-[18px] text-ink transition-colors hover:border-blue hover:bg-blue hover:text-paper disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full text-left">
      <form noValidate onSubmit={handleSubmit}>
        <label htmlFor={inputId} className="sr-only">
          Work email
        </label>

        {/* Desktop: single shared 56px frame. Mobile: field and button stacked full-width. */}
        <div
          className={`flex flex-col gap-2 sm:flex-row sm:items-stretch sm:gap-0 sm:border sm:p-[5px] ${
            isBlue
              ? hasInvalidBorder
                ? "sm:border-error sm:bg-paper"
                : "sm:border-paper sm:bg-paper"
              : hasInvalidBorder
                ? "sm:border-error sm:bg-paper"
                : "sm:border-[#A9C4FF] sm:bg-paper focus-within:sm:outline-2 focus-within:sm:outline-offset-2 focus-within:sm:outline-blue"
          } ${
            isBlue
              ? "focus-within:sm:outline-2 focus-within:sm:outline-offset-2 focus-within:sm:outline-paper"
              : ""
          }`}
        >
          <input
            ref={inputRef}
            id={inputId}
            type="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@company.com"
            value={email}
            readOnly={isSending}
            aria-invalid={hasInvalidBorder ? true : undefined}
            aria-describedby={isError || isFailed ? feedbackId : undefined}
            onChange={(e) => handleChange(e.target.value)}
            className={`h-[56px] w-full min-w-0 flex-1 border bg-paper px-4 font-sans text-[16px] text-ink placeholder:text-slate sm:h-[44px] sm:border-0 sm:focus-visible:outline-none ${
              isBlue ? "focus-on-blue" : ""
            } ${
              hasInvalidBorder
                ? "border-error sm:border-0"
                : isBlue
                  ? "border-paper sm:border-0"
                  : "border-[#A9C4FF] sm:border-0"
            }`}
          />

          <button
            type="submit"
            disabled={isSending}
            className={`outpost-btn type-action inline-flex h-[56px] w-full shrink-0 cursor-pointer items-stretch border border-blue bg-blue text-paper transition-colors hover:bg-[#1042BA] disabled:cursor-not-allowed disabled:opacity-90 sm:h-[44px] sm:w-auto ${
              isBlue ? "focus-on-blue" : ""
            }`}
          >
            <span className="flex w-[44px] shrink-0 items-center justify-center border-r border-blue bg-paper text-blue">
              <OutpostMark size={18} className="outpost-btn-mark" />
            </span>
            <span className="grid flex-1 place-items-center px-5 whitespace-nowrap sm:flex-none">
              {/* Hidden label locks button width so JOINING… never causes layout shift */}
              <span className="invisible col-start-1 row-start-1" aria-hidden="true">
                JOIN THE WAITLIST
              </span>
              <span className="col-start-1 row-start-1">
                {isSending ? "JOINING…" : "JOIN THE WAITLIST"}
              </span>
            </span>
          </button>
        </div>
      </form>

      {isError ? (
        <p
          id={feedbackId}
          role="alert"
          className={`mt-2.5 font-sans text-[14px] leading-[20px] ${
            isBlue
              ? "inline-block border border-error bg-paper px-3 py-1.5 text-error"
              : "text-error"
          }`}
        >
          {ERROR_INVALID_EMAIL}
        </p>
      ) : null}

      {isFailed ? (
        <div
          id={feedbackId}
          role="alert"
          className={`mt-2.5 border border-error px-4 py-3 font-sans text-[14px] leading-[20px] text-error ${
            isBlue ? "bg-paper" : "bg-[#FDF6F6]"
          }`}
        >
          {ERROR_FAILED}
        </div>
      ) : null}
    </div>
  );
}
