# Field Notes — Personal Portfolio

A cinematic, editorial personal portfolio built from scratch with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Motion** and **Three.js / React Three Fiber**.

The concept is **“Field Notes from an Unfinished System”**: near-black surfaces, sharp editorial typography, restrained crimson light, and one original procedural sculpture — *The Threshold* — anchoring the hero. The site is designed to grow with you: every section reads its repeatable content from small, typed data files, and adding a project automatically creates its case-study page.

> **Before you publish:** a few optional placeholders remain (portrait, skills, copy and artwork). See [Placeholder checklist](#placeholder-checklist) for the full list of things to replace.

---

## Quick start

Requirements: **Node.js 20.9 or newer** (developed on Node 26) and npm.

```bash
npm install        # install dependencies
npm run dev        # start the local dev server → http://localhost:3000
npm run typecheck  # TypeScript check (tsc --noEmit)
npm run build      # production build
npm run start      # serve the production build
npm run artwork    # optional: re-render the SVG art plates → WebP
```

The first `npm run dev` or `npm run build` downloads the three Google Fonts (Space Grotesk, Inter, JetBrains Mono) once and self-hosts them from your build — no runtime request to Google. If you are offline, reconnect before the first build.

---

## What is included

- **Homepage** with eight visible chapters when Skills is empty: Hero (`#home`, 01), About (`#about`, 02), Explore (`#explore`, 03), Selected work (`#work`, 04), Journey (`#journey`, 05), an unnumbered Four themes band, Beyond the Screen (`#beyond`, 06) and Contact (`#contact`, 07). Section order, numbers, labels and navigation live in one registry (`src/data/sections.ts`).
- **Optional Skills section**: an unnumbered band between Explore and Selected work. `src/data/skills.ts` ships with three empty categories; while they stay empty the section renders nothing at all — no markup, spacing or nav item. Skills use plain-language stages (Learning / Practising / Using regularly), never scores or bars.
- **Original 3D hero**: *The Threshold* is generated in code from extruded rounded rectangles, a faceted crimson core and an orbit ring, lit by a procedural studio environment. No model files or HDR downloads.
- **Graceful fallbacks**: a hand-drawn SVG version of the sculpture appears instantly, then cross-fades to the live canvas when WebGL is ready. If WebGL is missing, slow, or throws, the illustration stays.
- **Case-study system**: `/work/[slug]` is statically generated from `src/data/projects.ts`. Only six fields are required per project and every case-study block is optional, so non-coding projects fit the same model. One real project is included — this portfolio itself. Projects without a cover get a typographic fallback instead of stock imagery.
- **Interactive journey timeline**: a sticky chapter display + accordion that supports education, work, projects and milestones, with optional dates, organisations, roles, highlights and links. Hoshank's chapters use confirmed details with broad date labels where exact dates are unknown; future chapters can still be added as honest placeholders (no invented dates).
- **Beyond the Screen**: three original black-and-white SVG studies (also shipped as WebP) that form part of the site’s visual language, paired with three personal themes about movement, curiosity, people and solitude.
- **Working contact links**: confirmed Gmail compose destination for the Contact email CTA and Email row (`mailto:` remains in structured data and the mobile menu), plus LinkedIn, GitHub and Instagram profile links that open in a new tab. No fake contact form.
- **Accessible navigation**: transparent-to-solid header, active-section indicator, keyboard-friendly full-screen mobile menu (focus trap, Escape to close, body scroll lock). Same-page hash links use a small `HashLink` wrapper so clicking the section you are already on (for example “Back to top” when the URL already ends in `#home`) scrolls again instead of doing nothing.
- **Motion with manners**: short staged hero intro, scroll reveals, pointer-aware tilt and magnetic buttons — all disabled or softened for `prefers-reduced-motion`, and lighter on small screens.

---

## Tech stack

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript (strict) | Static rendering, file-based metadata, dynamic case-study routes, strong typing |
| Styling | Tailwind CSS v4 + a small design-token layer in `globals.css` | Fast layout work with one source of truth for colours and fonts |
| Motion | `motion` (Motion for React) | Small API for reveals, accordions and pointer effects; honours reduced motion |
| 3D | `three`, `@react-three/fiber`, `@react-three/drei` | Procedural sculpture + procedural environment lighting |
| Icons | `lucide-react` | A handful of crisp stroke icons |
| Art pipeline | Hand-written SVG → `sharp` → WebP (`npm run artwork`) | Original artwork, editable as code, shipped optimised |

No CSS-in-JS runtime, no analytics, no form backend and no unused UI kit. ESLint is intentionally omitted to keep the install lean; add `eslint` + `eslint-config-next` if you want it.

---

## Project structure

```text
artwork/                         Editable SVG source studies for "Beyond the screen"
public/images/                   Optimised WebP art plates + portfolio cover capture
scripts/render-artwork.mjs       SVG → WebP renderer (npm run artwork)
src/
  app/
    layout.tsx                   Fonts, metadata, skip link, grain, navbar, footer; runs content validation
    template.tsx                 Page-enter fade (skipped on the homepage)
    page.tsx                     Homepage composition (rendered in registry order) + metadata + JSON-LD
    not-found.tsx                404 page
    globals.css                  Design tokens, base styles, buttons, helpers
    icon.svg                     Favicon
    work/[slug]/page.tsx         Statically generated case-study page
  components/
    layout/                      Navbar, Footer, Providers, ScrollProgress
    sections/                    Hero, About, Interests, Skills, Projects, Journey, FourThemes, BeyondScreen, Contact
    three/                       HeroVisual (loader/fallback logic), HeroScene, AbstractObject, HeroFallback
    ui/                          Button, HashLink, MagneticButton, ProjectCard, Reveal, SectionHeading
  data/                          Repeatable content and copy: sections, site, interests, skills, projects, journey, themes, beyond
  hooks/                         useReducedMotion, useScrollProgress, useActiveSection
  lib/                           Motion tokens (animations.ts), helpers (utils.ts), content validation (validate-content.ts)
  styles/animations.css          Atmosphere, component effects, keyframes, reduced-motion rules
```

---

## Editing content

Repeatable content, links and copy blocks live in `src/data/`. The table below shows what each data file controls; longer structural headlines and intro paragraphs stay in their section components.

| File | Controls |
| --- | --- |
| `src/data/sections.ts` | Single source of truth for homepage sections: order, DOM `id`, `number` (or `null`), eyebrow `label`, navbar `navLabel` / `inNav`, landmark `ariaLabel`; exports `navSections`, `numberedSections`, `sectionHref(id)` and `getSection(id)` |
| `src/data/site.ts` | Name, wordmark, email, site URL, hero headline/body/CTAs, status labels, About paragraphs/focus/optional portrait, Contact copy and social links |
| `src/data/interests.ts` | Explore panels (title, kicker, description, areas, illustration type) |
| `src/data/skills.ts` | Optional Skills categories and plain-language stages (ships empty) |
| `src/data/projects.ts` | Every project card and case-study page (only six fields are required; everything else is optional) |
| `src/data/journey.ts` | Timeline chapters (`education`, `work`, `project`, `milestone`) with optional dates, roles, highlights and links |
| `src/data/themes.ts` | Four working themes shown between Journey and Beyond |
| `src/data/beyond.ts` | Art plates and notes about the studies |

Section numbers, navigation entries and `/#id` hrefs are not duplicated in components: sections read `getSection("id")` and links call `sectionHref("id")`. Longer section headlines and structural labels still live in components — for example the About statement, the Explore/Journey/Four themes/Beyond headings and intros, the case-study section headings, the Navbar/Footer taglines, and the Skills heading.

### Changing sections, numbering or navigation

Edit `src/data/sections.ts`:

- **Order** — the homepage (`src/app/page.tsx`) renders section components in registry order through a typed `Record<SectionId, ComponentType>` map; adding a registry entry without a matching component is a TypeScript error.
- **Numbers** — numbered chapters use two-digit strings and must run `01`, `02`, `03`… in order. Unnumbered bands (Skills, Four themes) use `number: null`. The hero's `01 / 07` count and each heading's `/ 04` mark are derived from the registry.
- **Navigation** — a section appears in the desktop and mobile nav only when `inNav: true`, and then it needs a non-empty `navLabel`. Set `inNav: false` to keep a section on the page without a nav link.
- **Anchors** — `id` is the DOM id and `sectionHref("work")` returns `"/#work"`. Keep ids lowercase kebab-case and unique.

### Adding skills (optional section)

`src/data/skills.ts` ships with three categories — Technology, AI & Systems, Business & Finance — and **no skills**. While every category is empty, `<Skills />` returns `null` before rendering a `<section>`, so there is no heading, no spacing and no nav item. The nav item is off by default (`inNav: false` on `skills` in `sections.ts`); turn it on only once the section has real content.

1. Add real entries to the matching category:
   ```ts
   {
     id: "technology",
     title: "Technology",
     description: "Software, interfaces and digital products.",
     skills: [
       {
         name: "TypeScript",
         stage: "practising",
         note: "Used for this portfolio and small experiments.",
       },
     ],
   }
   ```
2. Pick `stage` from `skillStageLabels`: `"learning"` → Learning, `"practising"` → Practising, `"using-regularly"` → Using regularly. Stages are plain words on purpose — there are no percentages, stars, bars or scores to maintain.
3. Optionally set `inNav: true` on the `skills` entry in `src/data/sections.ts` (its `navLabel` is already `"Skills"`).

Categories with an empty `skills` array stay hidden even when others are populated. Only add skills you can honestly describe; leave the section hidden until you can.

### Adding a project

1. Add an object to the `projects` array in `src/data/projects.ts`. Only `slug`, `title`, `category`, `year`, `overview` and `status` are required.
2. Optionally add a cover image under `public/images/` (16:10 works best; e.g. 1440×900 WebP) and fill in `cover` with `src`, `alt`, `width`, `height`, plus optional `label` (homepage card; defaults to “Project image”) and `caption` (case-study page).
3. That is it. The homepage card, alternating layout, `/work/<slug>` page, metadata, share data, JSON-LD and “next case study” link are all generated. Unknown slugs 404 cleanly.

```ts
{
  slug: "my-new-project",
  title: "My New Project",
  category: "Web App / Automation",
  role: "Design and development",   // optional; shown in the case-study fact strip
  year: "2026",
  overview: "One or two sentences shown on the card and page header.",
  status: "In progress",            // "In progress" | "Live" | "Experiment" | "Concept"
  // Everything below is optional — add only what is true and useful:
  idea: "The original idea or starting question.",
  challenge: "The problem or creative challenge it set out to solve.",
  approach: ["What you actually did, one honest line per step."],
  designDecisions: [{ title: "Choice", text: "Why you made it." }],
  tools: ["Next.js", "TypeScript"], // homepage "Built with", case-study "Tools & technologies" + "Core stack"
  learned: [{ title: "Takeaway", text: "Honest lesson from building it." }],
  improvements: ["What you would improve, fix or add next."],
  statusNote: "What works today and what is still missing.",
  tags: ["Web", "Experiment"],      // optional chips on the homepage card; also part of JSON-LD keywords
  cover: {
    src: "/images/my-new-project.webp",
    alt: "Describe the screenshot.",
    width: 1440,
    height: 900,
    label: "Live capture",
    caption: "Live capture — desktop hero",
  },
  demoUrl: "https://example.com",   // optional; https:// URL or site-internal path
  repoUrl: "https://github.com/you/repo", // optional; takes precedence over repoNote
  repoNote: "Repository — not public yet", // optional badge shown when there is no repoUrl
}
```

**Non-coding projects** use the same model. Leave `tools`, `approach`, `designDecisions` and `learned` out and include only the blocks that fit (for example `idea`, `challenge` and `statusNote`, with `tags` for context). Only the blocks you provide render, and the case-study marks are assigned to the blocks that exist — a partial project numbers its blocks `01`, `02`… in order, while the full portfolio case study keeps its `01 / 01b / 02 / 03 / 04 / 05` marks.

**Projects without a cover** need no image at all. Omit `cover` and both the homepage card and the case-study header render a CSS-only typographic cover in the same 16:10 frame (title, category, year). Their metadata omits Open Graph/Twitter images, falls back to a `summary` Twitter card, and the JSON-LD has no `image` property. `demoUrl` and `repoUrl` must be `https://` URLs or site-internal paths starting with `/`; `repoUrl` and `repoNote` cannot both be set (if neither is set, no repository button or badge appears).

The layout alternates automatically: even-indexed projects put media on the left, odd-indexed on the right. Optional fields render only when present, so nothing is ever a dead link.

### Editing the journey timeline

Each entry in `src/data/journey.ts` has a stable kebab-case `id`, a `kind` (`"education" | "work" | "project" | "milestone"`), a short `stage` eyebrow, a `title`, a one-line `summary`, and a period — either a free-form `dateLabel` or a `startDate` with optional `endDate` / `ongoing: true`. Use exact structured dates where they are confirmed and a broad `dateLabel` where they are not — never guess a date. Display numbers (`01`, `02`…) come from array order, so reordering or inserting entries needs no manual renumbering.

Optional fields, rendered only when present: `description` (longer story in the expanded panel), `organisation`, `role`, `highlights` (string list) and `links` (`{ label, href }` where `href` is an `https://` URL or a site path such as `"/#work"`). `getJourneyPeriod(entry)` formats the period: `dateLabel` wins; otherwise `startDate` and `endDate` join with an em dash, or `ongoing: true` shows `Present`.

```ts
{
  id: "bsc-economics",
  kind: "education",
  stage: "Education",
  title: "BSc Economics",
  summary: "Where I first studied how incentives and markets fit together.",
  description: "Optional longer story for the expanded panel.",
  startDate: "2023",
  endDate: "2026",
  organisation: "University name",
  role: "Student",
  highlights: ["Optional real detail", "Another real detail"],
  links: [{ label: "Programme page", href: "https://example.com/programme" }],
},
{
  id: "first-analyst-role",
  kind: "work",
  stage: "Work experience",
  title: "First analyst role",
  summary: "One-line overview.",
  startDate: "2026",
  ongoing: true,
  organisation: "Company",
  role: "Analyst",
}
```

**Placeholders:** chapters marked `placeholder: true` carry honest placeholder wording (`dateLabel: "Add years"` / `"Add dates"` and a `description` starting `"Placeholder —"`). They cannot carry confirmed-only fields — `organisation`, `role`, `startDate`, `endDate`, `ongoing` or `links` — until you replace the wording with real details and remove the `placeholder` flag. Validation rejects those combinations and also checks unique ids, valid kinds, `startDate` whenever `endDate`/`ongoing` is used, and links that point at known sections. None of the current chapters are placeholders; the flag remains available for future entries.

### Editing Explore

`src/data/interests.ts` holds the three panels. Card numbers (`01`, `02`…) are derived from array order in `Interests.tsx`, so there is no `number` field to keep in sync. `visual` selects the built-in illustration and must be one of `"stack"`, `"network"` or `"ledger"`. Titles must be unique, `areas` must be a non-empty list without duplicates, and all text fields must be non-empty.

### Adding an About portrait

`siteConfig.about.portrait` defaults to `null`, and nothing is rendered while it stays `null`. To add a real portrait, put the file under `public/` and set:

```ts
portrait: {
  src: "/images/portrait.webp",
  alt: "Describe yourself and the context in the photo.",
  width: 1200,
  height: 1500,
  caption: "Optional short caption.",
},
```

It renders above the About paragraphs with `next/image`; `width` and `height` must be positive whole numbers and should match the file's aspect ratio.

### Content validation

`src/lib/validate-content.ts` runs once at module scope in the server-only root layout (`src/app/layout.tsx`), so invalid content fails fast in both `next dev` and `next build` with one aggregated error listing every problem by its data path.

It is deliberately conservative: it checks the actual content data and the section registry, not JSX/TSX source. It covers:

- **Sections** — unique kebab-case ids, sequential two-digit numbers, `navLabel` required for `inNav`, at least one nav section.
- **Projects** — unique kebab-case slugs, required strings, valid status, non-empty optional arrays/notes, unique tools and tags, cover assets that exist under `public/` with positive whole dimensions and alt text, https/site-path URLs, known `/#section` references, and the `repoUrl` + `repoNote` conflict.
- **Journey** — unique ids, valid kinds, required copy, date coherence (`dateLabel` or `startDate`; never both `endDate` and `ongoing`), placeholder restrictions, non-empty highlights, link checks with known section ids.
- **Skills** — unique category ids, valid stages, no duplicate skill names within a category (empty categories are valid).
- **Site, interests, themes, beyond** — required copy, unique titles/numbers/ids, hero/CTA links, social link rules (placeholder rows keep an empty `href`; active rows need `https://` or `mailto:`; the email row must use either `mailto:siteConfig.email` or the exact Gmail compose URL for `siteConfig.email`, and its displayed value must match `siteConfig.email`), portrait and art-plate assets, positive whole dimensions.

Anchors rendered by components come from `sections.ts` via `sectionHref` / `getSection`; links stored in content data (hero CTAs, journey links, project URLs) are checked against the registry, so a `/#typo` fails the build.

### Replacing the “Beyond the screen” art

The three plates are original abstract studies, not stock photos and not pretend personal snapshots.

- Sources live in `artwork/beyond-structure.svg`, `artwork/beyond-ascent.svg` and `artwork/beyond-interlude.svg`.
- Edit them (or swap in entirely new files with the same names) and run `npm run artwork` to regenerate the WebP files in `public/images/`.
- If you change dimensions or add a plate, update `beyondPlates` in `src/data/beyond.ts` and the layout lists at the top of `src/components/sections/BeyondScreen.tsx`.
- To use your own photography instead, overwrite the WebP files and update the `alt` and `caption` fields in `beyond.ts`.

The `beyondNotes` array in `src/data/beyond.ts` holds three personal themes shown under `/ OUTSIDE THE ROUTINE` — movement, spontaneous curiosity, and people and solitude. The third note separates its two paragraphs with a blank line (`\n\n`). The plates remain abstract visual studies rather than photographs of personal experiences, so their captions describe the compositions.

`npm run artwork` uses `sharp` (installed as part of the Next.js image toolchain). If it is ever missing, run `npm install --save-dev sharp`.

### Replacing the project screenshot

`public/images/project-portfolio.webp` is a real capture of the homepage hero. After you personalise the site, retake it:

1. Run the site and open `http://localhost:3000` at **1440×900** with your browser window at 100% zoom.
2. Wait for the hero intro and the 3D scene to settle (a couple of seconds).
3. Capture the viewport and save it as `public/images/project-portfolio.webp` (1440×900). On Windows, the built-in Snipping Tool, ShareX or a browser extension works; any editor that can export WebP is fine.
4. Keep the 16:10 ratio so the card and case-study crop stay aligned.

---

## Placeholder checklist

Search for these values before deploying:

- [x] `siteConfig.name` — set to `"Hoshank"` (`src/data/site.ts`); also appears in metadata and JSON-LD automatically.
- [x] `siteConfig.wordmark` — set to `"Hoshank"` (navbar, mobile menu, footer).
- [x] `siteConfig.email` — set to `"hoshank.builds@gmail.com"`; `socials[0]` displays the same address and opens Gmail compose via `emailComposeUrl` (also used by the Contact CTA).
- [x] `siteConfig.siteUrl` — set to `"https://personal-portfolio-henna-eight-97.vercel.app"` (used for metadata base, canonical/OG URLs and JSON-LD).
- [x] `siteConfig.location` — removed; no location is displayed anywhere on the site.
- [x] `socials` — confirmed Email, LinkedIn, GitHub and Instagram entries with real destinations and no placeholder rows.
- [ ] `projects[0].demoUrl` — the repository link is set; add `demoUrl` once the portfolio is deployed to a public URL.
- [ ] `projects[0].statusNote` / `improvements` — update as the project evolves.
- [x] `journey.ts` — populated with confirmed education, data exploration, operations experience (September–November 2026), independent portfolio work and a forward-looking `Ahead` chapter. No placeholder entries remain; keep adding real dates and details as the story grows without inventing dates or achievements.
- [ ] `skills.ts` — categories ship empty, so the Skills section and its nav entry stay hidden. Add only skills you can honestly describe and set `inNav: true` on the `skills` section entry when ready.
- [ ] `siteConfig.about.portrait` — currently `null` (no image). Add a real portrait under `public/images/` and fill in `src`, `alt`, `width`, `height` and an optional `caption`.
- [ ] `beyond.ts` — rewrite the three notes and three art plates in your own voice; swap the art if you prefer.
- [x] `site.ts` hero/About/Contact copy — personalised for Hoshank; Contact copy confirmed and preserved.
- [ ] `public/images/project-portfolio.webp` — recapture after your changes.
- [ ] Browser tab icon (`src/app/icon.svg`) is a neutral crimson/ivory mark; adjust or replace if you have a personal monogram.

> Honesty note: only the portfolio itself is presented as a real project. There are no invented employers, testimonials, metrics, awards or fake screenshots.

---

## Design system

### Palette

Defined once in `src/app/globals.css` as CSS variables and exposed to Tailwind via `@theme inline`:

| Token | Value | Role |
| --- | --- | --- |
| `obsidian` | `#090909` | Page base |
| `carbon` | `#151515` | Section surfaces |
| `charcoal` | `#1D1D1D` | Panels and cards |
| `crimson` | `#C8102E` | Primary accent, CTA fills |
| `crimson-hot` | `#E01B3A` | Highlights, status dots, active underlines, big display words |
| `crimson-ink` | `#FF3B54` | Small red labels and indices (AA contrast on dark surfaces) |
| `wine` | `#3A111A` | Deep crimson glows and borders |
| `ivory` | `#F2F0ED` | Headlines and primary text |
| `smoke` | `#A7A7A7` | Body copy |
| `ash` | `#777777` | Decorative mid-grey marks (e.g. inactive timeline nodes) |
| `ash-ink` | `#8F8F8F` | Small muted metadata text |
| `line` | `#292929` | Hairline borders |

Two small tokens exist purely for legibility, because metadata labels run 10–11px:
- `ash-ink` (`#8F8F8F`): the palette's `#777777` reaches only about 4.4:1 on the near-black background, so muted text uses `#8F8F8F`, which clears WCAG AA (4.5:1) on every surface, including charcoal panels. It stays in the documented `ash` token for decorative marks.
- `crimson-ink` (`#FF3B54`): `#E01B3A` is only ~3.5–4.2:1 against dark panels, fine for fills, dots and large display words but not for small text. Small red labels use the slightly more luminous `crimson-ink`, which clears AA everywhere.

Metadata floor: every metadata label across the site uses at least `text-[0.625rem]` (10px) so small text stays readable at all sizes. Do not drop below this for labels or small text.

If you prefer the strict palette values everywhere, point `--ash-ink` and `--crimson-ink` in `globals.css` back at `#777777` and `#E01B3A`; the design is identical, only small-label contrast drops.

The balance is roughly 75% dark, 20% neutral, 5% crimson; gradients are sparse and always radial “studio light” rather than decorative rainbows. A fixed, aria-hidden SVG noise layer (`.grain-overlay`) adds film grain across the whole page.

### Typography

- **Space Grotesk** — display headings (`font-display`)
- **Inter** — body text (`font-sans`)
- **JetBrains Mono** — labels, metadata, buttons (`font-mono`, or `.meta`)

All three are loaded with `next/font/google` in `src/app/layout.tsx` and exposed as `--font-space-grotesk`, `--font-inter` and `--font-jetbrains-mono`.

### Motion tokens

`src/lib/animations.ts` holds shared easing curves (`EASE_OUT`, `EASE_IN_OUT`) and the hero choreography (`heroTiming`). The hero sequence — intro cover fade, headline lines, sculpture, body, CTAs, scroll cue — starts on delay offsets (`visualDelay` 0.82s, `bodyDelay` 0.98s, `ctaDelay` 1.08s, `scrollDelay` 1.32s) that all run in parallel over a 0.38s cover fade, so the headline and sculpture are readable by roughly **1.8 seconds** and the final fades settle at about 2.3s. Shorten the delays there if you want an even snappier opening.

Reduced-motion visitors skip the opening cover, headline slide, tilt, magnetic pull and idle 3D motion; the 3D canvas switches to `frameloop="demand"` and renders a single composed frame.

---

## How the 3D hero works

```text
Hero.tsx
  └─ HeroVisual.tsx (client)
       ├─ checks WebGL support after mount
       ├─ HeroFallback.tsx      SVG illustration: instant + always available
       └─ HeroScene.tsx         lazily imported (next/dynamic, ssr: false)
            ├─ CameraRig         frames the object for any aspect ratio
            ├─ Environment + Lightformer panels (procedural studio reflections)
            └─ AbstractObject    "The Threshold": 6 frames + core + orbit
```

- **Geometry** — `AbstractObject.tsx` builds each frame from a rounded-rectangle `THREE.Shape` with a rounded hole, extruded with bevels via `THREE.ExtrudeGeometry`. Six frames are staggered in depth and twisted around Y/Z, surrounding a faceted icosahedron core and one thin torus orbit. Edit `FRAME_SPECS` to change the silhouette.
- **Lighting** — no HDR file is downloaded. `HeroScene.tsx` renders a handful of `<Lightformer>` panels (warm key light above, pale fill left, crimson strip right, wine bounce below) into an environment map once (`frames={1}`). Direct lights add crisp highlights and a crimson point light pulses from inside.
- **Pointer response** — `AbstractObject` listens for mouse movement at the window level (the canvas itself is `pointer-events: none`) and eases the sculpture’s rotation toward the pointer with an exponential decay, so the feel is identical at 60Hz or 144Hz.
- **Loading** — `next/dynamic` splits Three.js/drei into their own chunk, loaded only in the browser. The fallback SVG is inline and renders immediately; the canvas layer fades in when `onCreated` fires.
- **Failure handling** — WebGL support is tested with a throwaway canvas context. A React error boundary catches runtime errors and `webglcontextlost` events, and keeps the SVG fallback visible.
- **Performance** — `IntersectionObserver` pauses the render loop when the hero is off-screen. On screens under 768px, DPR is capped lower, MSAA is disabled, curve/bevel segments are reduced and the environment map resolution is halved. `CameraRig` moves the camera back just enough to fit the sculpture at any aspect ratio instead of scaling the object, which keeps reflections clean.

If you want to change the piece without touching geometry, start with `FRAME_SPECS` and `TONES` in `AbstractObject.tsx`, then the `<Lightformer>` colours/intensities in `HeroScene.tsx`.

---

## Case-study page (`/work/[slug]`)

`src/app/work/[slug]/page.tsx` is a server component:

- `generateStaticParams()` emits one static page per project; `dynamicParams = false` makes unknown slugs 404 cleanly.
- `generateMetadata()` builds per-project title, description, canonical URL, Open Graph and Twitter cards. With a cover, the image settings match the full-card layout used for the portfolio case study; without a cover, share images are omitted and the Twitter card falls back to `summary`.
- The layout walks through: breadcrumb → title/overview/actions → cover capture (or typographic cover) → fact strip (year, status, role — or discipline when no `role` is set — and “Core stack” only when `tools` exists) → *The idea* → *The challenge* → *Approach* + tools & technologies → *Design decisions* → *Lessons learned* → *Status* + what I'd improve next → next-project link / all selected work and start a conversation. Each block renders only when its data is present; marks stay `01 / 01b / 02 / 03 / 04 / 05` for the full portfolio case study and renumber sequentially for partial projects.
- Optional `repoUrl` / `demoUrl` determine which action buttons appear. `repoUrl` takes precedence over `repoNote`, and when neither is set no repository badge renders. `statusNote` is optional; the status pill always renders.
- JSON-LD (`CreativeWork`) mirrors the visible page: `image` appears only with a cover, and `keywords` combines `tags` and `tools` when either exists.

## Four themes band

`src/components/sections/FourThemes.tsx` renders an unnumbered typographic band between the Journey timeline and Beyond the Screen. It reads from `src/data/themes.ts` — four working habits presented as practical approaches, not slogans. Each theme has a `number`, `title` and `text`. To change them, edit `themes.ts`; no component changes are needed.

---

## Accessibility & performance notes

- Semantic landmarks: one banner `<header>` (`<header>` elements inside cards and the case study are scoped to their `<article>`/`<section>` and are not banners), `<nav aria-label="Primary">`, one `<main id="main">`, ordered sections with accessible names, `<footer>`, and `<article>` for projects. Homepage and case-study pages each embed JSON-LD (`Person`, `CreativeWork`).
- Skip link to `#main`; visible `:focus-visible` rings (ivory ring + crimson halo) on every interactive element.
- Mobile menu behaves like a modal dialog: `role="dialog"`, `aria-modal`, focus moves to Close, Tab is trapped, Escape closes, focus returns to the Menu button, and background scroll is locked.
- Journey accordion buttons expose `aria-expanded` / `aria-controls`; panels are labelled regions. Summary text is repeated inside panels on small screens where the sticky preview may be off-screen.
- The 3D layer and all decorative layers are `aria-hidden`; the hero’s `<h1>` carries a complete text label.
- Images use `next/image` (lazy by default, responsive `sizes`, explicit dimensions to prevent layout shift). The case-study cover is above the fold, so it uses `loading="eager"` + `fetchPriority="high"` (Next 16 deprecates the old `priority` prop); the hero fallback is inline SVG (no request).
- Fonts are self-hosted via `next/font` with `display: swap`.
- `prefers-reduced-motion` is respected in three layers: a global CSS override, `MotionConfig reducedMotion="user"`, and explicit checks in components/hooks (including the 3D scene).
- No third-party scripts, analytics or iframes.
- **Without JavaScript**: a `<noscript>` style block skips the cinematic cover and forces every animated element to its final visible state (Motion writes hidden “from” styles into the server HTML). The Journey section additionally renders a `<noscript>` plain list of the remaining chapters, since the accordion cannot switch without script. With JavaScript disabled the page is fully readable; only the interactive extras (menu, accordion switching, 3D) are absent.

---

## Deployment

The site builds to static HTML plus optimised images and can be deployed anywhere that runs Next.js.

1. Update `siteConfig.siteUrl` (and other placeholders) first — canonical and Open Graph URLs depend on it.
2. Run `npm run typecheck` and `npm run build` locally.
3. **Vercel** (simplest): import the repository, keep the defaults (`next build` / Next.js preset). **Other Node hosts**: run `npm run build` then `npm run start` behind HTTPS. **Static export** is possible (`output: "export"` in `next.config.ts` with `images.unoptimized = true`) if you do not need Next’s image optimiser, though the included setup assumes the Node image optimiser.
4. After the first deploy, update `siteUrl` to your real domain and redeploy so share cards resolve correctly.

---

## Notes & trade-offs

- **One `Canvas`, one scene.** The 3D is deliberately limited to the hero so the rest of the page stays light; all other “3D-feeling” visuals are CSS/SVG.
- **Fallback first.** The live sculpture is an enhancement; the page is complete and readable with JavaScript disabled or WebGL unavailable.
- **No custom cursor, smooth-scroll hijacking or carousel.** Native scrolling plus sticky positioning and Motion keeps keyboard/touch behaviour predictable.
- **No CMS.** Content is typed TypeScript, which keeps the site fast and dependency-light. If you later want a CMS, the `src/data/*` modules are the seams to replace.
- **No ESLint config.** Removed during setup to fit a tight local disk budget. `npm run typecheck` and `next build` still validate types and compilation; add ESLint whenever you like.
- **Local Windows disk-space workaround.** While building this project the C: drive was almost full, so on *this machine only* the generated `.next` folder is a junction to `D:\opencode\personal-portfolio\.next`, and an empty `D:\opencode\personal-portfolio\node_modules` junction points back to the project's real `node_modules` (Turbopack resolves plugins from the build directory). Neither junction is part of the source and neither is required on a normal machine. If you move or copy the project, delete the `.next` junction (not the target) and let Next recreate a regular `.next` folder; do not turn `node_modules` into a link — keep it a real folder as npm expects. The npm cache on this machine is also set to `D:\npm-cache` via `npm config`.
