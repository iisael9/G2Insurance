"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

const ROTATE_MS = 5500;

const slides = [
  {
    src: "/hero-slide-1.jpg",
    label: "Fleet and commercial auto",
    alt: "White box trucks and cargo vans parked at distribution warehouse loading docks in Southern California",
  },
  {
    src: "/hero-slide-2.jpg",
    label: "Storefronts and retail",
    alt: "A row of small storefronts with awnings along a palm-lined street in Southern California",
  },
  {
    src: "/hero-slide-3.jpg",
    label: "Contractors and job sites",
    alt: "Steel framing and a parked excavator at a commercial construction site in Southern California",
  },
  {
    src: "/hero-slide-4.jpg",
    label: "Warehouses and operations",
    alt: "Pallet racks stacked with boxes and a parked forklift inside a warehouse",
  },
];

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [userPaused, setUserPaused] = useState<boolean | null>(null);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const rotationEnabled = userPaused === null ? !reducedMotion : !userPaused;

  useEffect(() => {
    if (!rotationEnabled) return;
    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, ROTATE_MS);
    return () => window.clearTimeout(timer);
  }, [rotationEnabled, index]);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Industries G2 insures"
      className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10] lg:aspect-[4/5]"
    >
      {slides.map((slide, slideIndex) => (
        <div
          key={slide.src}
          aria-hidden={slideIndex !== index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
            slideIndex === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            priority={slideIndex === 0}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
        </div>
      ))}

      <div className="absolute right-4 top-4 z-10 flex items-center gap-0.5 bg-card p-1 text-foreground shadow-sm">
        <div className="flex items-center">
          {slides.map((slide, slideIndex) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => setIndex(slideIndex)}
              aria-label={`Show slide ${slideIndex + 1} of ${slides.length}: ${slide.label}`}
              aria-current={slideIndex === index ? "true" : undefined}
              className="group p-2"
            >
              <span
                className={`block h-1.5 transition-all duration-500 ${
                  slideIndex === index
                    ? "w-7 bg-primary"
                    : "w-4 bg-border group-hover:bg-muted-foreground"
                }`}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setUserPaused(rotationEnabled)}
          aria-label={rotationEnabled ? "Pause slide rotation" : "Resume slide rotation"}
          className="flex h-8 w-8 items-center justify-center text-foreground transition-colors hover:text-primary"
        >
          {rotationEnabled ? (
            <Pause className="h-4 w-4" aria-hidden />
          ) : (
            <Play className="h-4 w-4" aria-hidden />
          )}
        </button>
      </div>

      <div className="absolute bottom-4 left-4 right-4 z-10 bg-card p-5 text-foreground sm:right-auto sm:max-w-xs">
        <p className="font-display text-xl font-semibold uppercase leading-none">
          One broker, more carriers
        </p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          We shop the market so you don&apos;t have to.
        </p>
      </div>
    </div>
  );
}
