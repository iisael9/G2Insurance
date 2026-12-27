import type { Metadata } from "next";
import Image from "next/image";
import { Handshake, MapPin, PhoneCall } from "lucide-react";
import { PageHero } from "../components/page-hero";
import { CtaBand } from "../components/cta-band";
import { JsonLd } from "../components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About G2 Insurance | Ontario, CA Broker",
  description:
    "Guide 2 Business & Auto Insurance Services LLC is an independent insurance broker in Ontario, California, serving businesses across the Inland Empire. Meet G2 and our approach to coverage.",
  path: "/about",
});

const values = [
  {
    icon: Handshake,
    title: "Independent",
    body: "We work for you, not for one carrier. That means options from multiple insurance companies and advice you can trust.",
  },
  {
    icon: PhoneCall,
    title: "Responsive",
    body: "You get a real person who returns calls and emails, explains the details, and follows through when something changes.",
  },
  {
    icon: MapPin,
    title: "Local",
    body: "We're based in Ontario and focus on the Inland Empire — we know the trades, industries, and risks that shape this region.",
  },
];

const facts = [
  { label: "Legal name", value: site.legalName },
  { label: "License", value: site.licenseLabel },
  { label: "Address", value: site.address.line },
  { label: "Phone", value: site.phone.display, href: site.phone.href },
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "Hours", value: site.hours.label },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About G2"
        title="A local broker in your corner."
        description="Guide 2 Business & Auto Insurance Services LLC is an independent insurance brokerage in Ontario, California. We help businesses and vehicle owners across the Inland Empire find coverage that fits — and stay protected as things change."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      <section className="bg-background">
        <div className="container-x py-16 md:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl font-bold uppercase leading-none tracking-[-0.01em] sm:text-4xl">
                Built on service, not sales quotas.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                G2 was built around a simple idea: insurance should come with a real person who
                answers, explains, and follows up. As an independent broker, we&apos;re not tied to
                a single carrier. We compare options from multiple insurance companies, walk you
                through what&apos;s covered and what isn&apos;t, and recommend the program that fits
                your operation and budget.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                From Main Street storefronts to warehouses and truck fleets, our clients count on us
                for straight answers and responsive service — before the policy is sold and after.
              </p>

              <h2 className="mt-12 font-display text-3xl font-bold uppercase leading-none tracking-[-0.01em] sm:text-4xl">
                Our mission
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                To deliver comprehensive insurance coverage with unmatched personal service. We
                believe in building lasting relationships founded on trust, transparency, and a
                genuine commitment to protecting what our clients have worked to build.
              </p>

              <h2 className="mt-12 font-display text-3xl font-bold uppercase leading-none tracking-[-0.01em] sm:text-4xl">
                Our approach
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                Every client gets individual attention and a customized coverage plan. We take the
                time to understand your business, your vehicles, and your risks, then guide you
                through the process from application to renewal to claims.
              </p>

              <h2 className="mt-12 font-display text-3xl font-bold uppercase leading-none tracking-[-0.01em] sm:text-4xl">
                What we do
              </h2>
              <ul className="mt-6 grid gap-px border border-border bg-border sm:grid-cols-2">
                <li className="bg-card p-6">
                  <h3 className="text-base font-semibold text-foreground">Commercial coverage</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Nine core lines, from general liability and property to garage keepers and
                    commercial auto.
                  </p>
                </li>
                <li className="bg-card p-6">
                  <h3 className="text-base font-semibold text-foreground">Personal lines</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Personal auto, home, and renters coverage on request. Call us to see what we can
                    place.
                  </p>
                </li>
                <li className="bg-card p-6">
                  <h3 className="text-base font-semibold text-foreground">Certificates &amp; COIs</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Need a certificate for a landlord, client, or job site? We help you get the right
                    documents quickly.
                  </p>
                </li>
                <li className="bg-card p-6">
                  <h3 className="text-base font-semibold text-foreground">Renewals &amp; claims</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    We review your coverage at renewal and help you navigate a claim when something
                    goes wrong.
                  </p>
                </li>
              </ul>
            </div>

            <aside className="flex flex-col gap-6 lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src="/g2building-01.jpg"
                  alt="Office building entrance with white columns and landscaped garden in Ontario, California"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="border border-border bg-card p-6 sm:p-8">
                <h2 className="font-display text-2xl font-semibold uppercase leading-none">
                  At a glance
                </h2>
                <dl className="mt-6 space-y-4">
                  {facts.map((fact) => (
                    <div key={fact.label}>
                      <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                        {fact.label}
                      </dt>
                      <dd className="mt-0.5 text-sm font-medium leading-relaxed text-foreground">
                        {"href" in fact && fact.href ? (
                          <a href={fact.href} className="transition-colors hover:text-primary">
                            {fact.value}
                          </a>
                        ) : (
                          fact.value
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="container-x py-16 md:py-20">
          <div className="grid gap-8 md:grid-cols-3">
            {values.map((value) => (
              <div key={value.title} className="border-t-2 border-primary pt-6">
                <value.icon className="h-7 w-7 text-primary" aria-hidden />
                <h2 className="mt-4 font-display text-2xl font-semibold uppercase leading-none">
                  {value.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{value.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to review your coverage?"
        description="Whether you're starting a business, adding a vehicle, or simply tired of overpaying, we're happy to take a look."
      />

      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "About", href: "/about" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: "About G2 Business & Auto Insurance",
            url: `${site.url}/about`,
            about: { "@id": `${site.url}/#organization` },
          },
        ]}
      />
    </>
  );
}
