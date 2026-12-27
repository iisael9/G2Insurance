import type { Metadata } from "next";
import { PageHero } from "../components/page-hero";
import { QuoteSection } from "../components/quote-section";
import { JsonLd } from "../components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact & Request a Quote",
  description:
    "Call (909) 493-3220 or send a quote request to G2 Business & Auto Insurance, an independent broker at 3350 Shelby St, Ste 200, Ontario, CA 91764.",
  path: "/contact",
});

const checklist = [
  {
    title: "Business basics",
    body: "Your legal business name, what you do, years in business, and roughly your annual revenue and payroll.",
  },
  {
    title: "Vehicles & drivers",
    body: "A list of business vehicles, who drives them, and where they're stored or operate.",
  },
  {
    title: "Your current policy",
    body: "If you have coverage now, the declarations page helps us compare apples to apples.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Request a quote."
        description="Tell us a little about your business and what you need to cover. We'll follow up by phone or email to gather details and compare options."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="bg-background">
        <div className="container-x py-14 md:py-16">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="eyebrow text-primary">Helpful to have</p>
              <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-[0.95] tracking-[-0.01em] text-balance sm:text-5xl">
                Speed up your quote.
              </h2>
            </div>
            <div className="lg:col-span-8">
              <ul className="grid gap-px border border-border bg-border sm:grid-cols-3">
                {checklist.map((item) => (
                  <li key={item.title} className="bg-card p-6">
                    <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted-foreground">
                Don&apos;t have everything handy? That&apos;s okay —{" "}
                <a href={site.phone.href} className="link-underline font-semibold text-foreground">
                  call {site.phone.display}
                </a>{" "}
                and we&apos;ll walk through it together.
              </p>
            </div>
          </div>
        </div>
      </section>

      <QuoteSection source="/contact" />

      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Contact", href: "/contact" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: "Contact G2 Business & Auto Insurance",
            url: `${site.url}/contact`,
            mainEntity: { "@id": `${site.url}/#organization` },
          },
        ]}
      />
    </>
  );
}
