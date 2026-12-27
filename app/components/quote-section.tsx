import { Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { site } from "@/lib/site";
import { QuoteForm } from "./quote-form";

type QuoteSectionProps = {
  source: string;
  defaultInsurance?: string;
  title?: string;
  description?: string;
};

export function QuoteSection({
  source,
  defaultInsurance = "Not sure yet",
  title = "Let's talk about your coverage.",
  description = "Send a few details and we'll follow up to gather what we need, compare options, and answer your questions. No pressure, no obligation.",
}: QuoteSectionProps) {
  return (
    <section id="quote" className="scroll-mt-24 border-t border-border bg-secondary">
      <div className="container-x py-16 md:py-24">
        <div className="max-w-2xl">
          <p className="eyebrow text-primary">Request a quote</p>
          <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-[0.95] tracking-[-0.01em] text-balance sm:text-5xl">
            {title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{description}</p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="border border-border bg-card p-6 sm:p-8">
              <h3 className="font-display text-2xl font-semibold uppercase leading-none">
                Talk to a broker
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Independent, local, and licensed in California. Call, email, or visit our Ontario
                office by appointment.
              </p>
              <dl className="mt-6 space-y-5">
                <div className="flex gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                      Phone
                    </dt>
                    <dd className="mt-0.5 text-base font-semibold">
                      <a href={site.phone.href} className="transition-colors hover:text-primary">
                        {site.phone.display}
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                  <div className="min-w-0">
                    <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                      Email
                    </dt>
                    <dd className="mt-0.5 break-words text-base font-semibold">
                      <a
                        href={`mailto:${site.email}`}
                        className="transition-colors hover:text-primary"
                      >
                        {site.email}
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                      Office
                    </dt>
                    <dd className="mt-0.5 text-base font-semibold">
                      <a
                        href={site.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-primary"
                      >
                        {site.address.line}
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                      Hours
                    </dt>
                    <dd className="mt-0.5 text-base font-semibold">{site.hours.label}</dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                      License
                    </dt>
                    <dd className="mt-0.5 text-base font-semibold">{site.licenseLabel}</dd>
                  </div>
                </div>
              </dl>
            </div>

            <iframe
              title="Map showing G2 Business & Auto Insurance at 3350 Shelby St, Ste 200, Ontario, CA 91764"
              src={site.mapEmbedUrl}
              width="100%"
              height="260"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full border border-border bg-card"
            />
          </div>

          <div className="lg:col-span-7">
            <div className="border border-border bg-card p-6 sm:p-8">
              <QuoteForm defaultInsurance={defaultInsurance} source={source} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
