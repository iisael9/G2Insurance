import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check, Phone } from "lucide-react";
import { PageHero } from "../../components/page-hero";
import { FaqList } from "../../components/faq-list";
import { QuoteSection } from "../../components/quote-section";
import { JsonLd } from "../../components/json-ld";
import { buttonStyles } from "../../components/ui/button";
import { coverages, getCoverage, getRelatedCoverages } from "@/lib/coverages";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

type CoveragePageProps = {
  params: { slug: string };
};

export const dynamicParams = false;

export function generateStaticParams() {
  return coverages.map((coverage) => ({ slug: coverage.slug }));
}

export function generateMetadata({ params }: CoveragePageProps): Metadata {
  const coverage = getCoverage(params.slug);
  if (!coverage) return {};

  return pageMetadata({
    title: coverage.metaTitle,
    description: coverage.metaDescription,
    path: `/coverage/${coverage.slug}`,
  });
}

export default function CoveragePage({ params }: CoveragePageProps) {
  const coverage = getCoverage(params.slug);
  if (!coverage) notFound();

  const related = getRelatedCoverages(coverage.slug);
  const path = `/coverage/${coverage.slug}`;

  return (
    <>
      <PageHero
        eyebrow="Coverage"
        title={coverage.name}
        description={coverage.short}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Coverage", href: "/coverage" },
          { label: coverage.name },
        ]}
      />

      <section className="bg-background">
        <div className="container-x py-16 md:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-8">
              <p className="text-lg leading-relaxed text-muted-foreground">{coverage.intro}</p>

              <h2 className="mt-12 font-display text-3xl font-bold uppercase leading-none tracking-[-0.01em] sm:text-4xl">
                What&apos;s covered
              </h2>
              <ul className="mt-6 grid gap-px border border-border bg-border sm:grid-cols-2">
                {coverage.covered.map((item) => (
                  <li key={item.title} className="bg-card p-6">
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                      <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>

              <h2 className="mt-12 font-display text-3xl font-bold uppercase leading-none tracking-[-0.01em] sm:text-4xl">
                Who it&apos;s for
              </h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {coverage.whoNeeds.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base text-foreground">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h2 className="mt-12 font-display text-3xl font-bold uppercase leading-none tracking-[-0.01em] sm:text-4xl">
                Common questions
              </h2>
              <div className="mt-5">
                <FaqList items={coverage.faqs} />
              </div>

              <p className="mt-8 text-xs leading-relaxed text-muted-foreground">
                This page is a general summary for informational purposes only and does not modify or
                replace the terms, conditions, limits, or exclusions of any insurance policy.
                Coverage availability varies by carrier, underwriting, and state. Let&apos;s talk
                through your specific situation.
              </p>
            </div>

            <aside className="lg:col-span-4">
              <div className="flex flex-col gap-6 lg:sticky lg:top-28">
                <div className="border border-border bg-secondary p-7">
                  <p className="eyebrow text-primary">Talk to a broker</p>
                  <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-none">
                    Let&apos;s review your coverage.
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    Tell us about your operations and we&apos;ll compare options from multiple
                    carriers.
                  </p>
                  <div className="mt-6 flex flex-col gap-3">
                    <Link href="#quote" className={buttonStyles({ className: "w-full" })}>
                      Request a quote
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                    <a
                      href={site.phone.href}
                      className={buttonStyles({ variant: "outline", className: "w-full" })}
                    >
                      <Phone className="h-4 w-4" aria-hidden />
                      {site.phone.display}
                    </a>
                  </div>
                  <p className="mt-4 text-xs uppercase tracking-[0.16em] text-muted-foreground">
                    {site.licenseLabel}
                  </p>
                </div>

                <div className="border border-border bg-card p-6">
                  <h2 className="font-display text-xl font-semibold uppercase leading-none">
                    Related coverage
                  </h2>
                  <ul className="mt-3">
                    {related.map((item) => (
                      <li key={item.slug} className="border-b border-border last:border-b-0">
                        <Link
                          href={`/coverage/${item.slug}`}
                          className="group flex items-center justify-between gap-3 py-3 text-sm font-semibold text-foreground transition-colors hover:text-primary"
                        >
                          {item.name}
                          <ArrowUpRight
                            className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                            aria-hidden
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/coverage"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary transition-colors hover:text-primary-hover"
                  >
                    All coverage
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <QuoteSection source={path} defaultInsurance={coverage.name} />

      <JsonLd
        data={[
          serviceSchema(coverage),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Coverage", href: "/coverage" },
            { name: coverage.name, href: path },
          ]),
        ]}
      />
    </>
  );
}
