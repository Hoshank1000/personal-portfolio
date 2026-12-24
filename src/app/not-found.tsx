import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { sectionHref } from "@/data/sections";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

/**
 * 404 — shown for unknown routes. It keeps the visitor inside the same visual
 * world and offers two clear ways back instead of a dead end.
 */
export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-obsidian pb-20 pt-[calc(var(--nav-height)+3rem)]"
    >
      {/* Quiet crimson glow + grid, matching the hero atmosphere */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_55%_at_78%_38%,rgba(58,17,26,0.75),transparent_68%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-50 [background-image:linear-gradient(to_right,rgba(242,240,237,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(242,240,237,0.04)_1px,transparent_1px)] [background-size:92px_92px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000,transparent_75%)]"
        aria-hidden="true"
      />

      <div className="shell relative">
        <div className="flex items-center gap-3.5">
          <span className="meta text-crimson-ink">/ Error 404</span>
          <span className="meta text-smoke">Off the map</span>
          <span className="h-px w-12 bg-line sm:w-20" aria-hidden="true" />
        </div>

        <p
          className="mt-6 select-none font-display text-[clamp(6rem,24vw,19rem)] font-bold leading-[0.8] tracking-[-0.07em] text-ivory"
          aria-hidden="true"
        >
          404<span className="text-crimson-hot">.</span>
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h1
              id="not-found-title"
              className="font-display text-[clamp(1.9rem,4vw,3.4rem)] font-bold uppercase leading-[0.95] tracking-[-0.04em] text-ivory"
            >
              This page is still unwritten.
            </h1>
            <p className="body-copy mt-5 max-w-[48ch]">
              The address you followed doesn&apos;t exist — or it hasn&apos;t
              been built yet. Either way, the good stuff is back this way.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <ButtonLink href={sectionHref("home")} variant="primary" icon="left">
              Back to home
            </ButtonLink>
            <ButtonLink href={sectionHref("work")} variant="secondary" icon="right">
              View selected work
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
