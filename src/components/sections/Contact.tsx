import { ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getSection } from "@/data/sections";
import { siteConfig } from "@/data/site";
import { formatIndex } from "@/lib/utils";

const { contact, socials, status, location } = siteConfig;
const section = getSection("contact");

// "MATTER." ends with the period we want to highlight in crimson.
const headlineLines = contact.headlineLines.map((line) => {
  const hasPeriod = line.endsWith(".");
  return {
    text: hasPeriod ? line.slice(0, -1) : line,
    hasPeriod,
  };
});

/**
 * SECTION 07 — CONTACT
 * --------------------
 * A single, focused invitation:
 * - Oversized headline with the exact supporting line from the brief.
 * - A large crimson email block that wipes to ivory on hover and follows the
 *   pointer very slightly via <MagneticButton>.
 * - Three unambiguous contact rows (Email / LinkedIn / GitHub) that always
 *   show where they lead. External links open in a new tab; there are no
 *   dead links or fake form endpoints.
 */
export function Contact() {
  const emailHref = `mailto:${siteConfig.email}`;

  return (
    <section
      id={section.id}
      aria-label={section.ariaLabel}
      className="contact-section section-space relative overflow-hidden"
    >
      <div className="shell relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-8">
          <SectionHeading
            className="lg:col-span-8"
            index={section.number}
            label={section.label}
            title={
              <>
                {headlineLines.map((line) => (
                  <span key={line.text} className="block">
                    {line.text}
                    {line.hasPeriod ? (
                      <span className="text-crimson-hot">.</span>
                    ) : null}
                  </span>
                ))}
              </>
            }
          />

          <Reveal delay={0.16} className="lg:col-span-4 lg:pb-1">
            <p className="text-[1.08rem] leading-[1.75] text-ivory/90 md:text-[1.15rem]">
              {contact.body}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="inline-flex items-center gap-2.5">
                <span className="status-dot" aria-hidden="true" />
                <span className="meta text-[0.625rem] tracking-[0.16em] text-smoke">
                  {status.label}
                </span>
              </span>
              <span className="meta text-[0.625rem] text-ash-ink">{location}</span>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-12 lg:gap-12">
          {/* Primary call to action */}
          <div className="lg:col-span-7">
            <Reveal y={30}>
              <MagneticButton className="w-full" strength={0.07}>
                <a
                  href={emailHref}
                  className="cta-block group"
                  aria-label={`Email ${siteConfig.name} at ${siteConfig.email}`}
                >
                  <span className="min-w-0">
                    <span className="meta block text-[0.625rem] tracking-[0.2em] text-ivory/75">
                      Email me directly
                    </span>
                    <span className="mt-3 block font-display text-[clamp(1.85rem,4vw,3.65rem)] font-bold uppercase leading-[0.94] tracking-[-0.045em]">
                      {contact.ctaLabel}
                    </span>
                    <span className="mt-4 block break-all font-mono text-[0.72rem] tracking-[0.1em] text-ivory/80 sm:text-xs">
                      {siteConfig.email}
                    </span>
                  </span>

                  <span className="cta-arrow" aria-hidden="true">
                    <ArrowUpRight size={24} strokeWidth={1.5} />
                  </span>
                </a>
              </MagneticButton>

              <div className="mt-6 flex items-start gap-3">
                <span
                  className="mt-[0.65rem] h-px w-6 shrink-0 bg-crimson-hot"
                  aria-hidden="true"
                />
                <p className="max-w-[46ch] text-sm leading-relaxed text-smoke">
                  {contact.note}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Direct contact rows */}
          <div className="lg:col-span-5">
            <Reveal delay={0.12}>
              <p className="meta text-[0.625rem] text-ash-ink">
                Or find me elsewhere
              </p>

              <ul className="mt-4 border-t border-line">
                {socials.map((social, index) => (
                  <li key={social.id}>
                    {social.placeholder ? (
                      <div
                        className="social-row group flex items-center justify-between gap-4 border-b border-line py-5"
                      >
                        <span className="flex min-w-0 items-baseline gap-4 sm:gap-5">
                          <span
                            className="meta w-5 shrink-0 text-[0.625rem] text-ash-ink"
                            aria-hidden="true"
                          >
                            {formatIndex(index)}
                          </span>
                          <span className="min-w-0">
                            <span className="block font-display text-xl font-medium tracking-[-0.02em] text-ivory">
                              {social.label}
                            </span>
                            <span className="mt-1 block truncate font-mono text-[0.65rem] uppercase tracking-[0.1em] text-ash-ink">
                              {social.value}
                            </span>
                          </span>
                        </span>
                        <span className="text-[0.625rem] text-ash-ink uppercase tracking-[0.14em]">
                          placeholder — add your URL
                        </span>
                      </div>
                    ) : (
                      <a
                        href={social.href}
                        className="social-row group flex items-center justify-between gap-4 border-b border-line py-5"
                        {...(social.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        <span className="flex min-w-0 items-baseline gap-4 sm:gap-5">
                          <span
                            className="meta w-5 shrink-0 text-[0.625rem] text-ash-ink"
                            aria-hidden="true"
                          >
                            {formatIndex(index)}
                          </span>
                          <span className="min-w-0">
                            <span className="block font-display text-xl font-medium tracking-[-0.02em] text-ivory">
                              {social.label}
                            </span>
                            <span className="mt-1 block truncate font-mono text-[0.65rem] uppercase tracking-[0.1em] text-ash-ink transition-colors duration-300 group-hover:text-smoke">
                              {social.value}
                            </span>
                          </span>
                        </span>

                        <span
                          className="social-arrow shrink-0 text-smoke"
                          aria-hidden="true"
                        >
                          <ArrowUpRight size={17} strokeWidth={1.5} />
                        </span>
                        {social.external ? (
                          <span className="sr-only">(opens in a new tab)</span>
                        ) : null}
                      </a>
                    )}
                  </li>
                ))}
              </ul>

              <p className="mt-6 flex items-center gap-3 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-ash-ink">
                <span className="h-px w-5 bg-line" aria-hidden="true" />
                Email is the most direct way to reach me
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
