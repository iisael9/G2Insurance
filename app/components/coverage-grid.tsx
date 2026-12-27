import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { coverages } from "@/lib/coverages";

export function CoverageGrid({ items = coverages }: { items?: typeof coverages }) {
  return (
    <ul className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
      {items.map((coverage) => (
        <li key={coverage.slug} className="flex">
          <Link
            href={`/coverage/${coverage.slug}`}
            className="group relative flex w-full flex-col bg-card p-6 transition-colors duration-200 hover:bg-background lg:p-7"
          >
            <span
              aria-hidden
              className="absolute inset-x-0 top-0 h-0.5 w-0 bg-primary transition-all duration-300 group-hover:w-full"
            />
            <div className="flex items-start justify-between gap-4">
              <Image
                src={coverage.icon}
                alt=""
                width={56}
                height={56}
                sizes="56px"
                className="h-12 w-12 object-contain"
              />
              <ArrowUpRight
                className="h-5 w-5 text-muted-foreground transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                aria-hidden
              />
            </div>
            <h3 className="mt-5 font-display text-2xl font-semibold uppercase leading-[0.95] tracking-tight text-foreground">
              {coverage.name}
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
              {coverage.short}
            </p>
            <span className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Explore coverage
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
