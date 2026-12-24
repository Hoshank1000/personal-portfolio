"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { HashLink } from "@/components/ui/HashLink";
import {
  getSection,
  navSections,
  navSectionIds,
  sectionHref,
} from "@/data/sections";
import { siteConfig } from "@/data/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_OUT } from "@/lib/animations";

/**
 * Fixed navigation bar + full-screen mobile menu.
 *
 * Desktop: transparent over the hero, then switches to a blurred dark bar
 * after 24px of scroll (and always uses the solid style on detail pages).
 *
 * Mobile: the "Menu" button opens a dialog-like overlay. While open:
 * - background scrolling is locked
 * - Escape closes it
 * - Tab / Shift+Tab are trapped inside
 * - focus returns to the Menu button on close
 */
export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const activeSection = useActiveSection(navSectionIds, isHome);
  const prefersReducedMotion = useReducedMotion();
  const contactLabel = getSection("contact").label;

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const overlayRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Solid navbar style after the visitor leaves the top of the page.
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Lock scroll, manage focus and close on Escape while the menu is open.
  useEffect(() => {
    if (!menuOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    const overlay = overlayRef.current;
    const desktopQuery = window.matchMedia("(min-width: 1024px)");

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }

      if (event.key !== "Tab" || !overlay) return;

      const focusable = Array.from(
        overlay.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const handleDesktopResize = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    desktopQuery.addEventListener("change", handleDesktopResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      desktopQuery.removeEventListener("change", handleDesktopResize);
      previouslyFocused?.focus?.();
    };
  }, [menuOpen]);

  const headerIsSolid = scrolled || !isHome;

  return (
    <>
      <header
        className="site-header fixed inset-x-0 top-0 z-50"
        data-scrolled={headerIsSolid ? "true" : "false"}
      >
        <div className="shell flex h-[var(--nav-height)] items-center justify-between gap-6">
          <HashLink
            href={sectionHref("home")}
            className="group flex shrink-0 items-center gap-3"
            aria-label={`${siteConfig.name} — home`}
          >
            <span className="font-display text-[1.6rem] font-bold leading-none tracking-[-0.07em] text-ivory">
              {siteConfig.wordmark}
              <span className="text-crimson-hot">.</span>
            </span>
            <span className="hidden h-3.5 w-px bg-line sm:block" aria-hidden="true" />
            <span className="meta hidden text-[0.625rem] text-ash-ink transition-colors duration-300 group-hover:text-smoke sm:block">
              Field notes / Vol. 01
            </span>
          </HashLink>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-6 xl:gap-8">
              {navSections.map((item, index) => {
                const isActive = isHome && activeSection === item.id;

                return (
                  <li key={item.id}>
                    <HashLink
                      href={sectionHref(item.id)}
                      className="nav-link"
                      aria-current={isActive ? "true" : undefined}
                    >
                      <span className="nav-link-index" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {item.label}
                    </HashLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <span className="status-dot" aria-hidden="true" />
            <span className="meta text-[0.625rem] tracking-[0.16em] text-smoke">
              {siteConfig.status.shortLabel}
            </span>
          </div>

          <button
            type="button"
            className="group flex items-center gap-3 lg:hidden"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label="Open navigation menu"
          >
            <span className="meta text-[0.625rem] text-ivory">Menu</span>
            <span className="grid h-10 w-10 place-items-center border border-line bg-obsidian/50 text-ivory transition-colors duration-300 group-hover:border-crimson">
              <Menu size={17} strokeWidth={1.5} aria-hidden="true" />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-menu"
            ref={overlayRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="menu-overlay fixed inset-0 z-[80] flex flex-col overflow-y-auto lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{
              opacity: 0,
              transitionEnd: { pointerEvents: "none" },
            }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.3, ease: EASE_OUT }}
          >
            <div className="shell flex h-[var(--nav-height)] shrink-0 items-center justify-between">
              <span className="font-display text-[1.6rem] font-bold leading-none tracking-[-0.07em] text-ivory">
                {siteConfig.wordmark}
                <span className="text-crimson-hot">.</span>
              </span>

              <button
                ref={closeButtonRef}
                type="button"
                className="group flex items-center gap-3"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
              >
                <span className="meta text-[0.625rem] text-ivory">Close</span>
                <span className="grid h-10 w-10 place-items-center border border-line bg-obsidian/50 text-ivory transition-colors duration-300 group-hover:border-crimson">
                  <X size={17} strokeWidth={1.5} aria-hidden="true" />
                </span>
              </button>
            </div>

            <div className="shell flex flex-1 flex-col justify-between gap-6 pb-6 pt-6 sm:gap-10 sm:pb-8 sm:pt-12">
              <nav aria-label="Mobile">
                <ul className="flex flex-col gap-3 sm:gap-4">
                  {navSections.map((item, index) => {
                    const isActive = isHome && activeSection === item.id;

                    return (
                      <motion.li
                        key={item.id}
                        initial={
                          prefersReducedMotion ? false : { opacity: 0, y: 22 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: prefersReducedMotion ? 0 : 0.08 + index * 0.055,
                          duration: 0.55,
                          ease: EASE_OUT,
                        }}
                      >
                        <HashLink
                          href={sectionHref(item.id)}
                          className="menu-link"
                          onClick={() => setMenuOpen(false)}
                          aria-current={isActive ? "true" : undefined}
                        >
                          <span
                            className="font-mono text-[0.65rem] font-normal tracking-[0.16em] text-crimson-ink"
                            aria-hidden="true"
                          >
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span>{item.label}</span>
                          {isActive ? (
                            <span
                              className="ml-auto h-1.5 w-1.5 rounded-full bg-crimson-hot"
                              aria-hidden="true"
                            />
                          ) : null}
                        </HashLink>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              <motion.div
                className="grid gap-6 border-t border-line pt-6 sm:grid-cols-2"
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  delay: prefersReducedMotion ? 0 : 0.4,
                  duration: 0.5,
                }}
              >
                <div>
                  <p className="meta text-[0.625rem] text-ash-ink">{contactLabel}</p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="mt-2 inline-block text-sm text-ivory underline-offset-4 hover:underline"
                  >
                    {siteConfig.email}
                  </a>
                </div>
                <div className="sm:text-right">
                  <p className="meta text-[0.625rem] text-ash-ink">Status</p>
                  <p className="mt-2 flex items-center gap-3 text-sm text-smoke sm:justify-end">
                    <span className="status-dot" aria-hidden="true" />
                    {siteConfig.status.label}
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
