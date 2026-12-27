import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { buttonStyles } from "./components/ui/button";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="container-x py-24 md:py-32">
        <p className="eyebrow text-primary-soft">404</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold uppercase leading-[0.95] tracking-[-0.01em] sm:text-6xl">
          We couldn&apos;t find that page.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-muted">
          The page may have moved, or the link might be out of date. Try the coverage index, head
          back home, or give us a call.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className={buttonStyles()}>
            Back to home
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link href="/coverage" className={buttonStyles({ variant: "outlineLight" })}>
            Explore coverage
          </Link>
          <a href={site.phone.href} className={buttonStyles({ variant: "outlineLight" })}>
            <Phone className="h-4 w-4" aria-hidden />
            {site.phone.display}
          </a>
        </div>
      </div>
    </section>
  );
}
