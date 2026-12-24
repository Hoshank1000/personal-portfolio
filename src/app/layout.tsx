import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Providers } from "@/components/layout/Providers";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { siteConfig } from "@/data/site";
import { validateContent } from "@/lib/validate-content";

// Fail fast in both `next dev` and `next build` if content data is invalid.
validateContent();

/**
 * Fonts are downloaded at build time and served from this site, so there is
 * no third-party font request at runtime and no layout shift. Each family
 * exposes a CSS variable that the design tokens in globals.css consume.
 */
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const defaultTitle = `${siteConfig.name} — I turn ideas into reality`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: defaultTitle,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: `${siteConfig.name} — Portfolio`,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  keywords: [
    "personal portfolio",
    "technology",
    "artificial intelligence",
    "automation",
    "systems thinking",
    "business",
    "web development",
  ],
  robots: {
    index: true,
    follow: true,
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#090909",
  colorScheme: "dark",
};

/**
 * Root layout
 * -----------
 * Shared by the homepage, case-study pages and the 404 page:
 * skip link → grain overlay → scroll progress → navbar → <main> → footer.
 * `<main id="main">` is the programmatic focus target for keyboard visitors.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-obsidian font-sans text-ivory antialiased">
        {/* Motion writes each animation's hidden starting state into the
            server HTML. Without JavaScript those inline styles would never
            clear, so reveal the content and skip the cinematic cover. */}
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<style>.hero-intro-cover{display:none!important}[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}</style>`,
          }}
        />

        <a href="#main" className="skip-link">
          Skip to content
        </a>

        {/* Decorative film grain sits above everything and never intercepts input. */}
        <div className="grain-overlay" aria-hidden="true" />

        <Providers>
          <ScrollProgress />
          <Navbar />

          <main id="main" tabIndex={-1}>
            {children}
          </main>

          <Footer />
        </Providers>
      </body>
    </html>
  );
}
