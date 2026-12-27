import Image from "next/image";
import Link from "next/link";
import { coverages } from "@/lib/coverages";
import { site } from "@/lib/site";

const footerLink = "text-sm text-ink-muted transition-colors hover:text-ink-foreground";
const footerHeading = "font-display text-sm font-semibold uppercase tracking-[0.2em] text-primary-soft";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="container-x py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex bg-card p-3">
              <Image
                src="/g2logo.png"
                alt="G2 Business & Auto Insurance"
                width={360}
                height={312}
                sizes="100px"
                className="h-14 w-auto"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-muted">
              Independent insurance broker in Ontario, California, helping businesses and vehicle
              owners across the Inland Empire find coverage that fits.
            </p>
            <address className="mt-5 text-sm not-italic leading-relaxed text-ink-muted">
              <span className="block text-ink-foreground">{site.legalName}</span>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-ink-foreground"
              >
                {site.address.line}
              </a>
              <br />
              <a href={site.phone.href} className="transition-colors hover:text-ink-foreground">
                {site.phone.display}
              </a>
              {" · "}
              <a href={`mailto:${site.email}`} className="transition-colors hover:text-ink-foreground">
                {site.email}
              </a>
            </address>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary-soft">
              {site.licenseLabel}
            </p>
          </div>

          <div className="md:col-span-4">
            <h2 className={footerHeading}>Coverage</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {coverages.map((coverage) => (
                <li key={coverage.slug}>
                  <Link href={`/coverage/${coverage.slug}`} className={footerLink}>
                    {coverage.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-3 md:grid-cols-1 md:gap-10">
            <div>
              <h2 className={footerHeading}>Company</h2>
              <ul className="mt-4 grid gap-2">
                <li>
                  <Link href="/about" className={footerLink}>
                    About G2
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className={footerLink}>
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/contact#quote" className={footerLink}>
                    Request a quote
                  </Link>
                </li>
                <li>
                  <a
                    href={site.reviewsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={footerLink}
                  >
                    Google reviews
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className={footerHeading}>Legal</h2>
              <ul className="mt-4 grid gap-2">
                <li>
                  <Link href="/privacy-policy" className={footerLink}>
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/sms-terms" className={footerLink}>
                    SMS Terms &amp; Conditions
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-ink-border pt-6">
          <p className="max-w-4xl text-xs leading-relaxed text-ink-muted">
            Coverage descriptions on this website are general summaries for informational purposes
            only and do not modify or replace the terms, conditions, limits, or exclusions of any
            insurance policy. Coverage availability varies by carrier, underwriting, and state.
            Submitting a quote request does not bind coverage. {site.name} is a licensed California
            insurance broker, {site.licenseLabel}.
          </p>
          <p className="mt-4 text-xs text-ink-muted">
            © {new Date().getFullYear()} {site.legalName} dba {site.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
