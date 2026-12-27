import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "../components/page-hero";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "SMS Terms & Conditions",
  description:
    "SMS Terms & Conditions for Guide 2 Business & Auto Insurance Services LLC — message types, frequency, data rates, STOP opt-out instructions, HELP assistance, and SMS privacy practices.",
  path: "/sms-terms",
});

const sections = [
  {
    id: "types-of-messages",
    title: "Types of messages",
    paragraphs: [
      "By opting in to receive SMS messages from Guide 2 Business & Auto Insurance Services LLC, you agree to receive messages regarding insurance quotes and applications, policy updates, account notifications, renewals, payment and billing reminders, appointment reminders, documentation requests and customer service.",
    ],
  },
  {
    id: "messaging-frequency",
    title: "Messaging frequency",
    paragraphs: ["Messaging frequency may vary."],
  },
  {
    id: "message-and-data-rates",
    title: "Message and data rates",
    paragraphs: ["Message and data rates may apply."],
  },
  {
    id: "opt-out-instructions",
    title: "Opt-out instructions",
    paragraphs: ["To opt out at any time, text STOP."],
  },
  {
    id: "assistance",
    title: "Assistance",
    paragraphs: [
      "For assistance, text HELP or visit our website at www.g2-insurance.com.",
    ],
  },
  {
    id: "voluntary-consent",
    title: "Voluntary consent",
    paragraphs: [
      "SMS consent is voluntary and is not a condition of purchasing insurance or receiving services.",
    ],
  },
  {
    id: "carrier-liability",
    title: "Carrier liability",
    paragraphs: ["Mobile carriers are not liable for delayed or undelivered messages."],
  },
  {
    id: "privacy-policy-and-terms-of-service",
    title: "Privacy Policy and Terms of Service",
    paragraphs: [
      "Visit www.g2-insurance.com to access our Privacy Policy and SMS Terms & Conditions. SMS consent is not shared with third parties or affiliates.",
    ],
  },
];

export default function SmsTermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="SMS Terms & Conditions"
        description="These terms apply when you opt in to receive text messages from Guide 2 Business & Auto Insurance Services LLC."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "SMS Terms & Conditions" }]}
      />

      <section className="bg-background">
        <div className="container-x py-16 md:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <aside className="lg:col-span-3">
              <nav aria-label="On this page" className="lg:sticky lg:top-28">
                <p className="eyebrow text-primary">On this page</p>
                <ul className="mt-4 space-y-2 border-l border-border pl-4">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="text-sm text-muted-foreground transition-colors hover:text-primary"
                      >
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            <article className="lg:col-span-9 lg:max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                {site.legalName}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">Last updated: December 2026</p>

              {sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-28">
                  <h2 className="mt-12 font-display text-2xl font-bold uppercase leading-none tracking-tight sm:text-3xl">
                    {section.title}
                  </h2>
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 40)}
                      className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg"
                    >
                      {paragraph}
                    </p>
                  ))}
                </section>
              ))}

              <div className="mt-10 border border-border bg-card p-6">
                <h2 className="font-display text-xl font-semibold uppercase leading-none">
                  Contact us
                </h2>
                <ul className="mt-4 space-y-2 text-base text-muted-foreground">
                  <li>{site.legalName}</li>
                  <li>{site.address.line}</li>
                  <li>
                    Phone:{" "}
                    <a href={site.phone.href} className="link-underline text-foreground">
                      {site.phone.display}
                    </a>
                  </li>
                  <li>
                    Email:{" "}
                    <a href={`mailto:${site.email}`} className="link-underline text-foreground">
                      {site.email}
                    </a>
                  </li>
                </ul>
              </div>

              <div className="mt-8 border-t border-border pt-6">
                <Link
                  href="/privacy-policy"
                  className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-primary transition-colors hover:text-primary-hover"
                >
                  Read our Privacy Policy
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
