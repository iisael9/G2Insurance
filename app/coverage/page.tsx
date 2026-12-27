import type { Metadata } from "next";
import { ArrowRight, Phone } from "lucide-react";
import { PageHero } from "../components/page-hero";
import { CoverageGrid } from "../components/coverage-grid";
import { CtaBand } from "../components/cta-band";
import { JsonLd } from "../components/json-ld";
import { ButtonLink } from "../components/ui/button";
import { absoluteUrl, breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Insurance Coverage for Inland Empire Businesses",
  description:
    "Explore commercial insurance coverage from G2 Business & Auto Insurance in Ontario, CA: BOP, general liability, property, umbrella, garage keepers, inland marine, E&O, workers' comp, and commercial auto.",
  path: "/coverage",
});

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Coverage" },
];

export default function CoverageIndexPage() {
  return (
    <>
      <PageHero
        eyebrow="Coverage"
        title="Insurance coverage for Inland Empire businesses."
        description="Nine core commercial lines — plus personal insurance on request. Explore each coverage to see what's protected, who needs it, and the questions owners ask most."
        breadcrumbs={crumbs}
      />

      <section className="border-b border-border bg-card">
        <div className="container-x py-16 md:py-20">
          <CoverageGrid />
        </div>
      </section>

      <section className="bg-background">
        <div className="container-x py-16 md:py-20">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="eyebrow text-primary">Personal lines</p>
              <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-[0.95] tracking-[-0.01em] text-balance sm:text-5xl">
                Need personal coverage too?
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                G2 is a broker for commercial and personal insurance products. If you need personal
                auto, home, or renters coverage, call us and we&apos;ll let you know what we can
                place for you.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <ButtonLink href="/contact#quote">
                Request a quote
                <ArrowRight className="h-4 w-4" aria-hidden />
              </ButtonLink>
              <a
                href={site.phone.href}
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-input px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Phone className="h-4 w-4" aria-hidden />
                {site.phone.display}
              </a>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />

      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Coverage", href: "/coverage" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Insurance Coverage | G2 Business & Auto Insurance",
            url: absoluteUrl("/coverage"),
            isPartOf: { "@id": `${site.url}/#website` },
          },
        ]}
      />
    </>
  );
}
