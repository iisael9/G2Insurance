import { ChevronDown } from "lucide-react";
import type { CoverageFaq } from "@/lib/coverages";

export function FaqList({
  items,
  className = "border-y border-border",
}: {
  items: readonly CoverageFaq[];
  className?: string;
}) {
  return (
    <div className={`divide-y divide-border ${className}`}>
      {items.map((item) => (
        <details key={item.question} className="group py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-left text-lg font-semibold leading-snug text-foreground [&::-webkit-details-marker]:hidden">
            <span>{item.question}</span>
            <ChevronDown
              className="mt-0.5 h-5 w-5 shrink-0 text-primary transition-transform duration-200 group-open:rotate-180"
              aria-hidden
            />
          </summary>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
