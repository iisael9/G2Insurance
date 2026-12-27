"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { submitQuote, type QuoteResult } from "../actions";
import { coverages } from "@/lib/coverages";
import { buttonStyles } from "./ui/button";

const insuranceOptions = [
  "Not sure yet",
  ...coverages.map((coverage) => coverage.name),
  "Personal insurance (auto, home, renters)",
  "Something else",
];

export function QuoteForm({
  defaultInsurance = "Not sure yet",
  source,
}: {
  defaultInsurance?: string;
  source: string;
}) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<QuoteResult | null>(null);
  const [submittedName, setSubmittedName] = useState("");
  const [formKey, setFormKey] = useState(0);

  const selectedInsurance = insuranceOptions.includes(defaultInsurance)
    ? defaultInsurance
    : "Not sure yet";

  useEffect(() => {
    if (result) statusRef.current?.focus();
  }, [result]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    setPending(true);
    setResult(null);

    try {
      const response = await submitQuote(formData);
      if (response.ok) {
        setSubmittedName(String(formData.get("name") ?? "").trim());
      }
      setResult(response);
    } catch {
      setResult({
        ok: false,
        message: "There was a problem sending your request. Please try again or call (909) 493-3220.",
      });
    } finally {
      setPending(false);
    }
  }

  function resetForm() {
    setResult(null);
    setSubmittedName("");
    setFormKey((value) => value + 1);
    formRef.current?.reset();
  }

  if (result?.ok) {
    return (
      <div
        ref={statusRef}
        role="status"
        tabIndex={-1}
        className="flex flex-col items-start gap-4 outline-none"
      >
        <span className="flex h-12 w-12 items-center justify-center bg-primary text-primary-foreground">
          <CheckCircle2 className="h-6 w-6" aria-hidden />
        </span>
        <h3 className="font-display text-3xl font-bold uppercase leading-none">Request received</h3>
        <p className="max-w-md text-base leading-relaxed text-muted-foreground">
          Thanks{submittedName ? `, ${submittedName.split(" ")[0]}` : ""}. Your request has been sent
          to our team. We&apos;ll follow up by phone or email to gather the details we need.
        </p>
        <button
          type="button"
          onClick={resetForm}
          className="text-sm font-semibold uppercase tracking-[0.12em] text-primary transition-colors hover:text-primary-hover"
        >
          Send another request
        </button>
      </div>
    );
  }

  const fieldErrors = result?.fieldErrors ?? {};

  return (
    <form key={formKey} ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate={false}>
      {result && !result.ok && (
        <div
          ref={statusRef}
          role="alert"
          tabIndex={-1}
          className="flex items-start gap-3 border border-primary bg-background p-4 text-sm font-medium text-primary outline-none"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
          <span>{result.message}</span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className="field-label">
            Full name <span className="text-primary">*</span>
          </label>
          <input
            id={`${uid}-name`}
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            required
            maxLength={120}
            aria-invalid={fieldErrors.name ? true : undefined}
            aria-describedby={fieldErrors.name ? `${uid}-name-error` : undefined}
            className="field-input"
          />
          {fieldErrors.name && (
            <p id={`${uid}-name-error`} className="mt-1.5 text-sm text-primary">
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${uid}-phone`} className="field-label">
            Phone <span className="text-primary">*</span>
          </label>
          <input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="(909) 555-0100"
            required
            maxLength={40}
            aria-invalid={fieldErrors.phone ? true : undefined}
            aria-describedby={fieldErrors.phone ? `${uid}-phone-error` : undefined}
            className="field-input"
          />
          {fieldErrors.phone && (
            <p id={`${uid}-phone-error`} className="mt-1.5 text-sm text-primary">
              {fieldErrors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${uid}-email`} className="field-label">
            Email <span className="text-primary">*</span>
          </label>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@yourbusiness.com"
            required
            maxLength={200}
            aria-invalid={fieldErrors.email ? true : undefined}
            aria-describedby={fieldErrors.email ? `${uid}-email-error` : undefined}
            className="field-input"
          />
          {fieldErrors.email && (
            <p id={`${uid}-email-error`} className="mt-1.5 text-sm text-primary">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${uid}-insurance`} className="field-label">
            What do you need insured? <span className="text-primary">*</span>
          </label>
          <select
            id={`${uid}-insurance`}
            name="insurance"
            defaultValue={selectedInsurance}
            required
            className="field-input appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='%236b6259' stroke-width='2' viewBox='0 0 24 24'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
            }}
          >
            {insuranceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`${uid}-comment`} className="field-label">
          Anything else we should know? <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <textarea
          id={`${uid}-comment`}
          name="comment"
          rows={4}
          maxLength={4000}
          placeholder="Tell us about your operations, vehicles, employees, or any coverage a landlord or client requires."
          className="field-input resize-y"
        />
      </div>

      <div className="border border-border bg-background p-4 sm:p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          Optional — SMS updates
        </p>
        <div className="mt-3 flex items-start gap-3">
          <input
            id={`${uid}-sms`}
            name="smsConsent"
            type="checkbox"
            value="yes"
            defaultChecked={false}
            className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer"
          />
          <label htmlFor={`${uid}-sms`} className="text-sm leading-relaxed text-muted-foreground">
            I agree to receive SMS messages from Guide 2 Business &amp; Auto Insurance Services LLC
            regarding insurance quotes, policy updates, renewals, payment reminders and customer
            service. Messaging frequency may vary. Message and data rates may apply. Text STOP to opt
            out or HELP for assistance. Consent is not a condition of purchase.
          </label>
        </div>
        <p className="mt-3 text-sm sm:pl-8">
          <Link
            href="/privacy-policy"
            target="_blank"
            className="link-underline font-medium text-foreground"
          >
            Privacy Policy
          </Link>
          <span className="mx-2 text-muted-foreground" aria-hidden>
            |
          </span>
          <Link
            href="/sms-terms"
            target="_blank"
            className="link-underline font-medium text-foreground"
          >
            SMS Terms &amp; Conditions
          </Link>
        </p>
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${uid}-website`}>Website</label>
        <input id={`${uid}-website`} type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="source" value={source} />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={pending}
          aria-busy={pending}
          className={buttonStyles({ className: "w-full sm:w-auto" })}
        >
          {pending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              Sending…
            </>
          ) : (
            <>
              Request my quote
              <ArrowRight className="h-4 w-4" aria-hidden />
            </>
          )}
        </button>
        <p className="text-xs leading-relaxed text-muted-foreground sm:max-w-xs">
          Submitting this form does not bind coverage. Please don&apos;t include Social Security,
          driver&apos;s license, or payment details.
        </p>
      </div>
    </form>
  );
}
