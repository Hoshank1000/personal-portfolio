import type { ReactNode } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { HashLink } from "@/components/ui/HashLink";
import { cn, isExternalUrl } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonIcon = "up-right" | "down" | "right" | "left" | "none";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  icon?: ButtonIcon;
  className?: string;
  /** Optional label for screen readers when the visible label needs context. */
  ariaLabel?: string;
  /** Open internal links (such as a live demo) in a new tab too. */
  newTab?: boolean;
};

const iconMap: Record<Exclude<ButtonIcon, "none">, LucideIcon> = {
  "up-right": ArrowUpRight,
  down: ArrowDown,
  right: ArrowRight,
  left: ArrowLeft,
};

/**
 * The site's shared link button.
 *
 * - Internal routes use Next.js <Link> for client-side navigation.
 * - External URLs and mailto links use a normal <a>.
 * - Styling comes from .btn / .btn-* in globals.css.
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  icon = "up-right",
  className,
  ariaLabel,
  newTab = false,
}: ButtonLinkProps) {
  const Icon = icon === "none" ? null : iconMap[icon];
  const classes = cn("btn", `btn-${variant}`, className);
  const opensNewTab = newTab || isExternalUrl(href);

  const content = (
    <>
      <span>{children}</span>
      {Icon ? (
        <span className="btn-icon" aria-hidden="true">
          <Icon size={14} strokeWidth={1.75} />
        </span>
      ) : null}
    </>
  );

  // Absolute URLs and email addresses are better handled by a native anchor.
  if (isExternalUrl(href) || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a
        href={href}
        className={classes}
        data-icon={icon}
        aria-label={ariaLabel}
        target={opensNewTab ? "_blank" : undefined}
        rel={opensNewTab ? "noopener noreferrer" : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <HashLink
      href={href}
      className={classes}
      data-icon={icon}
      aria-label={ariaLabel}
      target={opensNewTab ? "_blank" : undefined}
      rel={opensNewTab ? "noopener noreferrer" : undefined}
    >
      {content}
    </HashLink>
  );
}
