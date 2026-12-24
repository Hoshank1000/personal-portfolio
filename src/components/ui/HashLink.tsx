"use client";

import Link from "next/link";
import type { ComponentPropsWithoutRef, MouseEvent } from "react";

type HashLinkProps = Omit<ComponentPropsWithoutRef<typeof Link>, "href"> & {
  href: string;
};

/**
 * Next's <Link> only scrolls to a section when the URL hash changes. Clicking
 * a link to the hash that is already in the address bar — "View my work" after
 * scrolling back up, or "Back to top" after using the Home link — is therefore
 * a no-op. This wrapper keeps Next's client navigation for every normal click
 * and re-scrolls manually in that one case.
 */
export function HashLink({ href, onClick, ...rest }: HashLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);

    if (event.defaultPrevented) return;

    // Let the browser handle modified clicks (new tab, download, etc.).
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const url = new URL(href, window.location.href);
    const isSamePage =
      url.origin === window.location.origin &&
      url.pathname === window.location.pathname;
    const isCurrentHash = url.hash !== "" && url.hash === window.location.hash;

    if (!isSamePage || !isCurrentHash) return;

    const target = document.getElementById(
      decodeURIComponent(url.hash.slice(1)),
    );
    if (!target) return;

    event.preventDefault();

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    target.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return <Link href={href} onClick={handleClick} {...rest} />;
}
