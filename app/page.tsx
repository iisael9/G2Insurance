import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  FileText,
  Handshake,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
} from "lucide-react";
import { CoverageGrid } from "./components/coverage-grid";
import { FaqList } from "./components/faq-list";
import { QuoteSection } from "./components/quote-section";
import { ButtonLink, buttonStyles } from "./components/ui/button";
import { assurancePoints, homeFaqs, reviews, site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: site.title,
    description: site.description,
    path: "/",
  }),
  title: { absolute: site.title },
};

const assuranceIcons = [MapPin, Handshake, FileText, ShieldCheck];

const whyG2 = [
  {
    title: "We compare — we don't push.",
    body: "As an independent brokerage, we can show you options from multiple carriers and explain the trade-offs.",
  },
  {
    title: "Plain-English explanations.",
    body: "We translate limits, deductibles, and exclusions so you know what you're buying before you buy it.",
  },
  {
    title: "Local and accountable.",
    body: "You'll work with a licensed broker in Ontario who knows your account — not a rotating call center.",
  },
  {
    title: "Support beyond the sale.",
    body: "Certificates of insurance, renewals, and claim guidance when you need them.",
  },
];

const steps = [
  {
    number: "01",
    title: "Tell us about your business",
    body: "Call, email, or send the quote form with a few basics: what you do, what you own or drive, your employees, and any coverage a landlord or client requires.",
  },
  {
    number: "02",
    title: "We compare carriers",
    body: "We match your risk with the right carriers and walk you through options side by side — limits, deductibles, and cost.",
  },
  {
    number: "03",
    title: "You're covered and supported",
    body: "Once you choose, we bind coverage, send your documents, and stay available for certificates, renewals, and claims.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-secondary">
        <div className="container-x relative grid gap-10 py-14 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-24">
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="eyebrow rise flex items-center gap-3 text-primary">
              <span aria-hidden className="h-2 w-2 shrink-0 bg-primary" />
              Independent insurance broker · Ontario, CA
            </p>
            <h1 className="rise rise-1 mt-6 font-display text-[2.75rem] font-bold uppercase leading-[0.9] tracking-[-0.01em] text-balance text-foreground sm:text-6xl lg:text-[4.6rem] xl:text-[5.1rem]">
              Business &amp; auto insurance in{" "}
              <span className="text-primary">Ontario, CA</span>
            </h1>
            <p className="rise rise-2 mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              G2 is a local, independent broker. We compare coverage from multiple carriers to
              protect your business, your vehicles, and the people who keep them running — then
              stay with you at renewal and claim time.
            </p>
            <div className="rise rise-3 mt-8 flex flex-wrap gap-3">
              <Link href="#quote" className={buttonStyles()}>
                Request a quote
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <a href={site.phone.href} className={buttonStyles({ variant: "outline" })}>
                <Phone className="h-4 w-4" aria-hidden />
                {site.phone.display}
              </a>
            </div>
            <ul className="rise rise-4 mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                {site.licenseLabel}
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                {site.hours.label}
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                Ontario, California
              </li>
            </ul>
          </div>

          <div className="relative lg:col-span-5">
            <div
              aria-hidden
              className="absolute -bottom-4 -right-4 hidden h-full w-full border-b-4 border-r-4 border-primary lg:block"
            />
            <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10] lg:aspect-[4/5]">
              <Image
                src="/hero-ontario-business.jpg"
                alt="A local business owner standing beside his work van outside an auto shop in Southern California"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-card p-5 text-foreground sm:right-auto sm:max-w-xs">
                <p className="font-display text-xl font-semibold uppercase leading-none">
                  One broker, more carriers
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  We shop the market so you don&apos;t have to.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Assurance strip */}
      <section aria-label="Why work with G2" className="border-b border-border bg-background">
        <div className="container-x">
          <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {assurancePoints.map((point, index) => {
              const Icon = assuranceIcons[index] ?? ShieldCheck;
              return (
                <div key={point.title} className="bg-background p-6 lg:p-8">
                  <Icon className="h-6 w-6 text-primary" aria-hidden />
                  <h2 className="mt-4 font-display text-xl font-semibold uppercase leading-none">
                    {point.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {point.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Coverage */}
      <section className="border-b border-border bg-card">
        <div className="container-x py-16 md:py-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow text-primary">What we cover</p>
              <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-[0.95] tracking-[-0.01em] text-balance sm:text-5xl lg:text-[3.5rem]">
                Coverage built around how you run your business.
              </h2>
            </div>
            <div className="flex max-w-sm flex-col items-start gap-4 md:items-end">
              <p className="text-base leading-relaxed text-muted-foreground">
                From storefronts and warehouses to fleets and job sites — plus personal lines when
                you need them.
              </p>
              <ButtonLink href="/coverage" variant="outline" size="sm">
                Compare all coverage
                <ArrowRight className="h-4 w-4" aria-hidden />
              </ButtonLink>
            </div>
          </div>
          <div className="mt-10">
            <CoverageGrid />
          </div>
        </div>
      </section>

      {/* Why G2 */}
      <section className="bg-background">
        <div className="container-x py-16 md:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="relative lg:col-span-5">
              <div aria-hidden className="absolute -left-4 -top-4 hidden h-40 w-40 bg-primary lg:block" />
              <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10] lg:aspect-[4/5]">
                <Image
                  src="/why-g2-broker.jpg"
                  alt="An insurance broker reviewing coverage documents with two small-business owners at a table"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute bottom-4 right-4 flex items-center gap-3 bg-card p-4 text-foreground shadow-lg">
                  <ShieldCheck className="h-8 w-8 shrink-0 text-primary" aria-hidden />
                  <div>
                    <p className="font-display text-lg font-semibold uppercase leading-none">
                      Independent broker
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                      {site.licenseLabel}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="eyebrow text-primary">Why G2</p>
              <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-[0.95] tracking-[-0.01em] text-balance sm:text-5xl">
                One broker. More options. Less runaround.
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                Every carrier has its own appetite, limits, and pricing. As an independent broker,
                we do the comparing for you and recommend the program that actually fits your
                operation — not the one that is easiest to sell.
              </p>
              <ul className="mt-8 space-y-5">
                {whyG2.map((item) => (
                  <li key={item.title} className="flex gap-4">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-secondary text-primary">
                      <Check className="h-4 w-4" aria-hidden />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-9">
                <ButtonLink href="/about">
                  Meet your broker
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-y border-border bg-secondary">
        <div className="container-x py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="eyebrow text-primary">How it works</p>
              <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-[0.95] tracking-[-0.01em] text-balance sm:text-5xl">
                From first call to covered — in three steps.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                Insurance shouldn&apos;t feel like a guessing game. Here&apos;s what working with G2
                looks like.
              </p>
            </div>
            <ol className="lg:col-span-8">
              {steps.map((step, index) => (
                <li
                  key={step.number}
                  className={`grid grid-cols-[auto,1fr] gap-5 border-t border-border py-7 sm:gap-8 ${
                    index === 0 ? "border-t-0 pt-0" : ""
                  } ${index === steps.length - 1 ? "pb-0" : ""}`}
                >
                  <span
                    aria-hidden
                    className="font-display text-5xl font-bold leading-none text-primary sm:text-6xl"
                  >
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-semibold uppercase leading-none sm:text-3xl">
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="border-y border-border bg-card">
        <div className="container-x py-16 md:py-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-primary">Google reviews</p>
              <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-[0.95] tracking-[-0.01em] text-balance sm:text-5xl">
                What clients say on Google.
              </h2>
            </div>
            <a
              href={site.reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold uppercase tracking-[0.12em] text-primary transition-colors hover:text-primary-hover"
            >
              Read reviews on Google
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {reviews.map((review) => (
              <figure
                key={review.name}
                className="flex flex-col border border-border bg-background p-6 lg:p-7"
              >
                <div className="flex items-center gap-1" role="img" aria-label="Rated 5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-primary text-primary" aria-hidden />
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 text-base leading-relaxed text-foreground">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-border pt-4">
                  <span className="block text-sm font-semibold text-foreground">{review.name}</span>
                  <span className="mt-0.5 block text-xs uppercase tracking-[0.14em] text-muted-foreground">
                    {review.meta}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Service area */}
      <section className="border-b border-border bg-background">
        <div className="container-x py-14 md:py-20">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="eyebrow text-primary">Service area</p>
              <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-[0.95] tracking-[-0.01em] text-balance sm:text-5xl">
                Serving Ontario and the Inland Empire.
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="text-lg leading-relaxed text-muted-foreground">
                Our office is on Shelby Street in Ontario, just off the 10 Freeway. We work with
                businesses across San Bernardino and Riverside counties — by phone, email, or in
                person.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {site.serviceAreas.map((city) => (
                  <li key={city} className="border border-border bg-card px-3 py-1.5 text-sm text-foreground">
                    {city}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-background">
        <div className="container-x py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="eyebrow text-primary">FAQ</p>
              <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-[0.95] tracking-[-0.01em] text-balance sm:text-5xl">
                Questions, answered.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                Don&apos;t see your question? Call{" "}
                <a href={site.phone.href} className="link-underline font-semibold text-foreground">
                  {site.phone.display}
                </a>{" "}
                or send a message below.
              </p>
            </div>
            <div className="lg:col-span-8">
              <FaqList items={homeFaqs} />
            </div>
          </div>
        </div>
      </section>

      <QuoteSection source="/" />
    </>
  );
}
