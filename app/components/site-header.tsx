"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { site } from "@/lib/site";
import { buttonStyles } from "./ui/button";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-20">
        <Link href="/" className="flex shrink-0 items-center" onClick={() => setOpen(false)}>
          <Image
            src="/g2logo.png"
            alt="G2 Business & Auto Insurance"
            width={360}
            height={312}
            priority
            sizes="110px"
            className="h-12 w-auto lg:h-14"
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {site.nav.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`text-sm font-semibold uppercase tracking-[0.12em] transition-colors hover:text-primary ${
                  active ? "text-primary" : "text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={site.phone.href}
            className="flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-primary"
          >
            <Phone className="h-4 w-4 text-primary" aria-hidden />
            {site.phone.display}
          </a>
          <Link href="/contact#quote" className={buttonStyles({ size: "sm" })}>
            Get a quote
          </Link>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <a
            href={site.phone.href}
            aria-label={`Call ${site.phone.display}`}
            className="flex h-11 w-11 items-center justify-center text-foreground"
          >
            <Phone className="h-5 w-5" aria-hidden />
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center text-foreground"
          >
            {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-border bg-background lg:hidden">
          <nav aria-label="Mobile" className="container-x flex flex-col py-2">
            {site.nav.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`border-b border-border py-4 font-display text-2xl font-semibold uppercase tracking-wide ${
                    active ? "text-primary" : "text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="flex flex-col gap-3 py-5">
              <Link
                href="/contact#quote"
                onClick={() => setOpen(false)}
                className={buttonStyles()}
              >
                Get a quote
              </Link>
              <a href={site.phone.href} className={buttonStyles({ variant: "outline" })}>
                <Phone className="h-4 w-4" aria-hidden />
                {site.phone.display}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
