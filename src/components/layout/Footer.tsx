import { ArrowUp } from "lucide-react";
import { HashLink } from "@/components/ui/HashLink";
import { sectionHref } from "@/data/sections";
import { siteConfig } from "@/data/site";

/**
 * Minimal closing footer with the wordmark, copyright and a back-to-top link.
 * The year is read when the page is rendered — no manual update needed.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-obsidian">
      <div className="shell flex flex-col gap-8 py-10 md:flex-row md:items-end md:justify-between md:py-12">
        <div>
          <HashLink
            href={sectionHref("home")}
            className="inline-block font-display text-[2.4rem] font-bold leading-none tracking-[-0.07em] text-ivory"
            aria-label={`${siteConfig.name} — back to home`}
          >
            {siteConfig.wordmark}
            <span className="text-crimson-hot">.</span>
          </HashLink>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ash-ink">
            {siteConfig.status.note}
          </p>
        </div>

        <div className="flex flex-col gap-4 md:items-end">
          <HashLink
            href={sectionHref("home")}
            className="meta group inline-flex w-fit items-center gap-2 text-[0.625rem] text-smoke transition-colors duration-300 hover:text-ivory"
          >
            Back to top
            <ArrowUp
              size={13}
              strokeWidth={1.5}
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </HashLink>
          <p className="meta text-[0.625rem] tracking-[0.14em] text-ash-ink">
            © {year} {siteConfig.name}. Built from scratch. Still becoming.
          </p>
        </div>
      </div>
    </footer>
  );
}
