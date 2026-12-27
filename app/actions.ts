"use server";

import { Resend } from "resend";
import EmailTemplate from "./components/email-template";

export type QuoteResult = {
  ok: boolean;
  message: string;
  fieldErrors?: Record<string, string>;
};

const TO_EMAIL = "veronica@getg2insurance.com";
const FROM_EMAIL = "G2 Website <onboarding@resend.dev>";

function singleLine(value: FormDataEntryValue | null, maxLength: number) {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n\t]+/g, " ").replace(/\s+/g, " ").trim().slice(0, maxLength);
}

function multiLine(value: FormDataEntryValue | null, maxLength: number) {
  if (typeof value !== "string") return "";
  return value.replace(/\r\n/g, "\n").trim().slice(0, maxLength);
}

export async function submitQuote(formData: FormData): Promise<QuoteResult> {
  // Honeypot field: bots fill it, people never see it.
  if (singleLine(formData.get("website"), 100)) {
    return { ok: true, message: "Request received." };
  }

  const name = singleLine(formData.get("name"), 120);
  const email = singleLine(formData.get("email"), 200).toLowerCase();
  const phone = singleLine(formData.get("phone"), 40);
  const insurance = singleLine(formData.get("insurance"), 120) || "Not sure yet";
  const message = multiLine(formData.get("comment"), 4000);
  const source = singleLine(formData.get("source"), 200) || "/";
  const smsConsent = formData.get("smsConsent") === "yes";
  const submittedAt = new Date().toISOString();

  const fieldErrors: Record<string, string> = {};

  if (name.length < 2) {
    fieldErrors.name = "Please enter your full name.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }
  const phoneDigits = phone.replace(/\D/g, "");
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    fieldErrors.phone = "Please enter a valid phone number.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      message: "Please check the highlighted fields and try again.",
      fieldErrors,
    };
  }

  const apiKey = process.env.g2ins;
  if (!apiKey) {
    console.error("[v0] Quote form: missing Resend API key.");
    return {
      ok: false,
      message: `We couldn't send your request right now. Please call us at (909) 493-3220.`,
    };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: [TO_EMAIL],
      replyTo: email,
      subject: `Quote request: ${insurance.slice(0, 60)} — ${name.slice(0, 80)}`,
      react: EmailTemplate({
        name,
        email,
        phone,
        insurance,
        message: message || "N/A",
        smsConsent,
        submittedAt,
        source,
      }),
    });

    if (error) {
      console.error("[v0] Quote form: Resend returned an error.", error.name);
      return {
        ok: false,
        message: "There was a problem sending your request. Please try again or call (909) 493-3220.",
      };
    }
  } catch (error) {
    console.error(
      "[v0] Quote form: unexpected send error.",
      error instanceof Error ? error.message : "Unknown error"
    );
    return {
      ok: false,
      message: "There was a problem sending your request. Please try again or call (909) 493-3220.",
    };
  }

  return { ok: true, message: "Request received." };
}
