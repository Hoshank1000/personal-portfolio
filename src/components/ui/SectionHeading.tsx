import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  /** Two-digit section number from the registry, e.g. "02"; omit for unnumbered sections. */
  index?: string | null;
  /** Short editorial label, e.g. "About". */
  label: string;
  /** Usually a JSX headline split across lines with <span className="block">. */
  title: ReactNode;
  /** Optional introductory paragraph beneath the headline. */
  description?: ReactNode;
  /** Default is bold and oversized; compact suits longer headlines. */
  size?: "default" | "compact";
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
};

/**
 * Shared editorial section header: a numbered mono label and an oversized
 * display headline. Every homepage section uses it, but each section controls
 * its own grid and supporting content around it.
 */
export function SectionHeading({
  index,
  label,
  title,
  description,
  size = "default",
  className,
  titleClassName,
  descriptionClassName,
}: SectionHeadingProps) {
  return (
    <div className={cn("relative", className)}>
      <Reveal>
        <div className="flex items-center gap-3.5">
          {index ? (
            <span className="meta text-crimson-ink">/ {index}</span>
          ) : null}
          <span className="meta text-smoke">{label}</span>
          <span className="h-px w-12 bg-line sm:w-20" aria-hidden="true" />
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <h2
          className={cn(
            "mt-6 font-display font-bold uppercase leading-[0.9] tracking-[-0.05em] text-ivory md:mt-8",
            size === "compact"
              ? "text-[clamp(2.15rem,4.85vw,5rem)]"
              : "text-[clamp(2.45rem,5.5vw,5.75rem)]",
            titleClassName,
          )}
        >
          {title}
        </h2>
      </Reveal>

      {description ? (
        <Reveal delay={0.16}>
          <p className={cn("body-copy mt-6 max-w-[54ch]", descriptionClassName)}>
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
