import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "../components/page-hero";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy Policy for Guide 2 Business & Auto Insurance Services LLC — what personal information we collect, how we use and share it, and our SMS privacy and consent practices.",
  path: "/privacy-policy",
});

const sections = [
  {
    id: "personal-information-we-collect",
    title: "Personal information we collect",
    paragraphs: [
      "We may collect your name, business name, mailing and business address, email address, telephone number, driver and vehicle information, insurance history, policy information, and business operations information necessary to provide insurance services.",
    ],
  },
  {
    id: "how-we-use-your-information",
    title: "How we use your information",
    paragraphs: [
      "We use personal information to prepare insurance quotes, process applications, issue, service and renew policies, communicate about payments and documentation, provide customer service, and comply with applicable legal and regulatory requirements.",
    ],
  },
  {
    id: "sharing-of-personal-information",
    title: "Sharing of personal information",
    paragraphs: [
      "We may share necessary personal information with insurance carriers, wholesalers, managing general agencies, premium finance companies and authorized service providers to provide insurance-related services. We may also disclose information when required by law.",
    ],
  },
  {
    id: "sms-privacy-and-consent",
    title: "SMS privacy and consent",
    paragraphs: [
      "No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. SMS opt-in data and consent will not be shared with any third parties or affiliates.",
      "Customers who voluntarily opt in may receive insurance quotes, policy updates, renewal notices, payment reminders and customer service messages. Messaging frequency may vary. Message and data rates may apply. To opt out at any time, text STOP. For assistance, text HELP or visit www.g2-insurance.com.",
    ],
  },
  {
    id: "information-security",
    title: "Information security",
    paragraphs: [
      "We take reasonable measures to protect personal information against unauthorized access, disclosure, misuse or loss.",
    ],
  },
  {
    id: "contact-us",
    title: "Contact us",
    paragraphs: [
      "For questions about this Privacy Policy, contact Guide 2 Business & Auto Insurance Services LLC through www.g2-insurance.com.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="How Guide 2 Business & Auto Insurance Services LLC collects, uses, and shares personal information."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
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
                  Contact details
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
                  <li>
                    Website:{" "}
                    <Link href="/" className="link-underline text-foreground">
                      www.g2-insurance.com
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="mt-8 border-t border-border pt-6">
                <Link
                  href="/sms-terms"
                  className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-primary transition-colors hover:text-primary-hover"
                >
                  Read our SMS Terms &amp; Conditions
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
