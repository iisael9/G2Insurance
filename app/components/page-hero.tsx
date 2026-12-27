import { Breadcrumbs, type BreadcrumbItem } from "./breadcrumbs";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
};

export function PageHero({ eyebrow, title, description, breadcrumbs }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-ink text-ink-foreground">
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-1/2 hidden -translate-y-1/2 flex-col items-end gap-3 lg:flex"
      >
        <span className="block h-5 w-72 bg-primary-deep" />
        <span className="block h-5 w-[26rem] bg-primary-deep" />
        <span className="block h-5 w-56 bg-primary" />
        <span className="block h-5 w-40 bg-primary-deep" />
      </div>
      <div className="container-x relative py-12 sm:py-16 lg:py-20">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        <p className={`eyebrow text-primary-soft ${breadcrumbs ? "mt-8" : ""}`}>{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold uppercase leading-[0.95] tracking-[-0.01em] text-balance sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">{description}</p>
        )}
      </div>
    </section>
  );
}
