import { ArrowRight, Phone } from "lucide-react";
import { ButtonLink } from "./ui/button";
import { site } from "@/lib/site";

type CtaBandProps = {
  title?: string;
  description?: string;
  quoteHref?: string;
};

export function CtaBand({
  title = "Ready to talk coverage?",
  description = "Tell us what you're protecting. We'll help you compare options — no pressure and no obligation.",
  quoteHref = "/contact#quote",
}: CtaBandProps) {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="container-x flex flex-col items-start justify-between gap-8 py-12 md:flex-row md:items-center md:py-16">
        <div>
          <h2 className="max-w-2xl font-display text-3xl font-bold uppercase leading-[0.95] text-balance sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed">{description}</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <ButtonLink href={quoteHref} variant="light">
            Request a quote
            <ArrowRight className="h-4 w-4" aria-hidden />
          </ButtonLink>
          <a
            href={site.phone.href}
            className="inline-flex items-center justify-center gap-2 rounded-sm border border-primary-foreground px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-primary-foreground transition-colors duration-200 hover:bg-primary-foreground hover:text-ink"
          >
            <Phone className="h-4 w-4" aria-hidden />
            {site.phone.display}
          </a>
        </div>
      </div>
    </section>
  );
}
