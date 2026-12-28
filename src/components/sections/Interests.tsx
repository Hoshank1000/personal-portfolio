"use client";

import { useRef, type PointerEvent } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { interests, type Interest } from "@/data/interests";
import { getSection } from "@/data/sections";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn, formatIndex } from "@/lib/utils";

const section = getSection("explore");

/* --------------------------------------------------------------------------
   FOUR ILLUSTRATIONS
   Each panel gets a bespoke vector composition instead of a stock icon.
   Wrapper <g> elements keep fixed rotation attributes while inner
   "art-shift-*" groups can be animated safely with CSS transforms.
   -------------------------------------------------------------------------- */

function TechnologyArt() {
  return (
    <svg
      viewBox="0 0 380 300"
      className="interest-art h-full w-full overflow-visible"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="tech-plate" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#575252" />
          <stop offset="0.45" stopColor="#242222" />
          <stop offset="1" stopColor="#343030" />
        </linearGradient>
      </defs>

      <g transform="translate(196 150)">
        {/* Back plate */}
        <g transform="rotate(-17) translate(-18 12)">
          <g className="art-shift-a">
            <rect
              x="-112"
              y="-76"
              width="224"
              height="152"
              rx="16"
              fill="#121212"
              stroke="#3b3b3b"
              strokeWidth="1.5"
            />
            <rect x="-90" y="-54" width="52" height="6" rx="3" fill="#3c3c3c" />
            <rect x="-90" y="-38" width="130" height="6" rx="3" fill="#282828" />
            <rect x="-90" y="44" width="68" height="12" rx="6" fill="#232323" />
          </g>
        </g>

        {/* Middle plate */}
        <g>
          <g className="art-shift-b">
            <rect
              x="-118"
              y="-80"
              width="236"
              height="160"
              rx="18"
              fill="url(#tech-plate)"
              stroke="#77706e"
              strokeWidth="1.5"
            />
            <rect
              x="-98"
              y="-60"
              width="196"
              height="120"
              rx="10"
              fill="#111111"
              stroke="#383535"
              strokeWidth="1"
            />
            <rect x="-82" y="-42" width="48" height="8" rx="4" fill="#c8102e" />
            <rect x="-82" y="-24" width="142" height="6" rx="3" fill="#494747" />
            <rect x="-82" y="-10" width="112" height="6" rx="3" fill="#323030" />
            <rect x="-82" y="4" width="126" height="6" rx="3" fill="#262525" />
            <text
              x="-82"
              y="42"
              fill="#9a9491"
              fontFamily="monospace"
              fontSize="10"
              letterSpacing="2"
            >
              BUILD( )
            </text>
            <circle cx="88" cy="40" r="8" fill="#c8102e" />
            <path
              d="M84 40h8M88 36v8"
              stroke="#f2f0ed"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </g>
        </g>

        {/* Front plate */}
        <g transform="rotate(16) translate(18 -12)">
          <g className="art-shift-c">
            <rect
              x="-98"
              y="-66"
              width="196"
              height="132"
              rx="14"
              fill="#0d0d0d"
              stroke="#5b5655"
              strokeWidth="1.5"
            />
            <path
              d="M-68 -30h96M-68 -10h66M-68 10h82"
              stroke="#3f3c3c"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <rect x="-68" y="32" width="42" height="10" rx="5" fill="#c8102e" />
            <path
              d="M56 -40l18 18-18 18M68 -40l18 18-18 18"
              stroke="#f2f0ed"
              strokeWidth="1.5"
              opacity="0.7"
            />
          </g>
        </g>
      </g>
    </svg>
  );
}

function SystemsArt() {
  return (
    <svg
      viewBox="0 0 340 280"
      className="interest-art h-full w-full overflow-visible"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="sys-core" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ff7084" />
          <stop offset="0.35" stopColor="#d4122f" />
          <stop offset="1" stopColor="#6f0a19" />
        </radialGradient>
      </defs>

      <g transform="translate(170 142)">
        <g className="art-shift-a">
          {/* Connections */}
          <g stroke="#55504f" strokeWidth="1.2">
            <path d="M0 0L-112-70" />
            <path d="M0 0L-94 78" />
            <path d="M0 0L90-82" />
            <path d="M0 0L110 58" />
            <path d="M0 0L2-98" />
            <path d="M0 0L62 96" />
            <path d="M-112-70L-94 78" strokeDasharray="3 7" stroke="#383535" />
            <path d="M90-82L110 58" strokeDasharray="3 7" stroke="#383535" />
            <path d="M-112-70L2-98" stroke="#383535" />
            <path d="M2-98L90-82" stroke="#383535" />
          </g>
          {/* Highlighted flow through the system */}
          <path
            d="M-112-70L0 0L110 58"
            stroke="#e01b3a"
            strokeWidth="1.4"
            opacity="0.8"
          />
        </g>

        <g className="art-shift-b">
          {/* Faint crimson field around the core */}
          <circle r="40" fill="#c8102e" opacity="0.12" />
          <circle r="22" fill="url(#sys-core)" stroke="#e01b3a" strokeWidth="1.2" />
          <circle r="5" fill="#f2f0ed" />

          {/* Outer nodes: circles and squares alternate */}
          <circle cx="-112" cy="-70" r="9" fill="#131313" stroke="#a39c99" strokeWidth="1.5" />
          <circle cx="-112" cy="-70" r="2.5" fill="#c8102e" />

          <rect x="-101" y="70" width="14" height="14" fill="#131313" stroke="#a39c99" strokeWidth="1.5" />
          <rect x="-96" y="75" width="4" height="4" fill="#f2f0ed" />

          <circle cx="90" cy="-82" r="11" fill="#131313" stroke="#a39c99" strokeWidth="1.5" />
          <circle cx="90" cy="-82" r="3" fill="#c8102e" />

          <rect x="103" y="50" width="16" height="16" fill="#131313" stroke="#a39c99" strokeWidth="1.5" />
          <rect x="109" y="56" width="4" height="4" fill="#f2f0ed" />

          <rect x="-4" y="-110" width="14" height="14" fill="#131313" stroke="#a39c99" strokeWidth="1.5" />
          <rect x="1" y="-105" width="4" height="4" fill="#c8102e" />

          <circle cx="62" cy="96" r="7" fill="#c8102e" stroke="#ff8192" strokeWidth="1" />
        </g>

        <g
          fill="#8d8784"
          fontFamily="monospace"
          fontSize="9"
          letterSpacing="2"
        >
          <text x="-148" y="-88">INPUT</text>
          <text x="-14" y="-128">LOGIC</text>
          <text x="88" y="100">OUTPUT</text>
          <text x="-116" y="106">TOOLS</text>
        </g>
      </g>
    </svg>
  );
}

/** Business illustration is generated from a few numbers so the bars stay aligned. */
const LEDGER_BARS = [
  { x: -170, top: 32, width: 44 },
  { x: -110, top: -10, width: 44 },
  { x: -50, top: -52, width: 44 },
  { x: 10, top: -90, width: 44 },
  { x: 70, top: -128, width: 44 },
];
const LEDGER_BASE_Y = 92;
const LEDGER_DX = 13;
const LEDGER_DY = -10;
const LEDGER_FUTURE = { x: 130, top: -162, width: 44 };

function BusinessArt() {
  const trendPoints = [
    ...LEDGER_BARS.map(
      (bar) => `${bar.x + bar.width / 2 + LEDGER_DX / 2},${bar.top + LEDGER_DY}`,
    ),
    `${LEDGER_FUTURE.x + LEDGER_FUTURE.width / 2 + LEDGER_DX / 2},${LEDGER_FUTURE.top + LEDGER_DY}`,
  ].join(" ");

  return (
    <svg
      viewBox="0 0 420 320"
      className="interest-art h-full w-full overflow-visible"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="ledger-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#504b4a" />
          <stop offset="1" stopColor="#1a1818" />
        </linearGradient>
        <linearGradient id="ledger-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7a7370" />
          <stop offset="1" stopColor="#393535" />
        </linearGradient>
        <linearGradient id="ledger-side" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f2c2c" />
          <stop offset="1" stopColor="#111010" />
        </linearGradient>
      </defs>

      <g transform="translate(194 174) rotate(-7)">
        <g className="art-shift-a">
          {/* Faint ledger lines */}
          <g stroke="#3b3838" strokeWidth="1" strokeDasharray="2 8" opacity="0.55">
            <path d="M-190 92H200" />
            <path d="M-190 22H200" />
            <path d="M-190 -48H200" />
            <path d="M-190 -118H200" />
          </g>
        </g>

        <g className="art-shift-b">
          {LEDGER_BARS.map((bar) => {
            const bottom = LEDGER_BASE_Y;
            const top = bar.top;

            return (
              <g key={bar.x}>
                {/* Top face */}
                <path
                  d={`M${bar.x} ${top} L${bar.x + LEDGER_DX} ${top + LEDGER_DY} L${bar.x + bar.width + LEDGER_DX} ${top + LEDGER_DY} L${bar.x + bar.width} ${top} Z`}
                  fill="url(#ledger-top)"
                  stroke="#77706d"
                  strokeWidth="0.8"
                />
                {/* Side face */}
                <path
                  d={`M${bar.x + bar.width} ${top} L${bar.x + bar.width + LEDGER_DX} ${top + LEDGER_DY} L${bar.x + bar.width + LEDGER_DX} ${bottom + LEDGER_DY} L${bar.x + bar.width} ${bottom} Z`}
                  fill="url(#ledger-side)"
                  stroke="#4a4645"
                  strokeWidth="0.8"
                />
                {/* Front face */}
                <rect
                  x={bar.x}
                  y={top}
                  width={bar.width}
                  height={bottom - top}
                  fill="url(#ledger-front)"
                  stroke="#77706d"
                  strokeWidth="1"
                />
              </g>
            );
          })}

          {/* The next, not-yet-built step */}
          <g
            stroke="#e01b3a"
            strokeWidth="1.3"
            strokeDasharray="5 5"
            fill="#c8102e"
            fillOpacity="0.06"
          >
            <path
              d={`M${LEDGER_FUTURE.x} ${LEDGER_FUTURE.top} L${LEDGER_FUTURE.x + LEDGER_DX} ${LEDGER_FUTURE.top + LEDGER_DY} L${LEDGER_FUTURE.x + LEDGER_FUTURE.width + LEDGER_DX} ${LEDGER_FUTURE.top + LEDGER_DY} L${LEDGER_FUTURE.x + LEDGER_FUTURE.width} ${LEDGER_FUTURE.top} Z`}
            />
            <path
              d={`M${LEDGER_FUTURE.x + LEDGER_FUTURE.width} ${LEDGER_FUTURE.top} L${LEDGER_FUTURE.x + LEDGER_FUTURE.width + LEDGER_DX} ${LEDGER_FUTURE.top + LEDGER_DY} L${LEDGER_FUTURE.x + LEDGER_FUTURE.width + LEDGER_DX} ${LEDGER_BASE_Y + LEDGER_DY} L${LEDGER_FUTURE.x + LEDGER_FUTURE.width} ${LEDGER_BASE_Y} Z`}
            />
            <rect
              x={LEDGER_FUTURE.x}
              y={LEDGER_FUTURE.top}
              width={LEDGER_FUTURE.width}
              height={LEDGER_BASE_Y - LEDGER_FUTURE.top}
            />
          </g>
        </g>

        <g className="art-shift-c">
          {/* Trajectory line across the top faces */}
          <polyline
            points={trendPoints}
            stroke="#e01b3a"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {LEDGER_BARS.map((bar) => (
            <rect
              key={bar.x}
              x={bar.x + bar.width / 2 + LEDGER_DX / 2 - 3}
              y={bar.top + LEDGER_DY - 3}
              width="6"
              height="6"
              fill="#f2f0ed"
              stroke="#c8102e"
              strokeWidth="1"
            />
          ))}
          <rect
            x={LEDGER_FUTURE.x + LEDGER_FUTURE.width / 2 + LEDGER_DX / 2 - 3}
            y={LEDGER_FUTURE.top + LEDGER_DY - 3}
            width="6"
            height="6"
            fill="#e01b3a"
          />
        </g>

        <g
          fill="#9a9491"
          fontFamily="monospace"
          fontSize="9"
          letterSpacing="2.5"
        >
          <text x="-44" y="120">NOW</text>
          <text x="140" y="120" fill="#e01b3a">
            NEXT
          </text>
        </g>
      </g>
    </svg>
  );
}

function HumanArt() {
  return (
    <svg
      viewBox="0 0 360 300"
      className="interest-art h-full w-full overflow-visible"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <g transform="translate(180 146)">
        <g className="art-shift-a">
          <circle r="108" stroke="#302d2d" strokeWidth="1" strokeDasharray="2 8" />
          <circle r="84" stroke="#2a2727" strokeWidth="1" />
          <path d="M-132 0H132" stroke="#343131" strokeWidth="1" strokeDasharray="2 8" />
        </g>

        <g className="art-shift-b">
          <circle r="78" stroke="#3c3838" strokeWidth="1" />
          <circle
            r="78"
            stroke="#77706d"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="300 491"
            transform="rotate(-90)"
          />
          <circle r="60" stroke="#322f2f" strokeWidth="1" />
          <circle
            r="60"
            stroke="#c8102e"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="190 377"
            transform="rotate(30)"
          />
          <circle r="42" stroke="#3c3838" strokeWidth="1" />
          <circle
            r="42"
            stroke="#f2f0ed"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeDasharray="88 264"
            transform="rotate(-60)"
            opacity="0.7"
          />
        </g>

        <g className="art-shift-c">
          <path
            d="M-132 20H-76L-56 -22L-34 56L-12 0L8 20H132"
            stroke="#e01b3a"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="-76" cy="20" r="3" fill="#f2f0ed" />
          <circle cx="132" cy="20" r="4" fill="#c8102e" stroke="#ff8192" strokeWidth="1" />
        </g>

        <g
          fill="#8d8784"
          fontFamily="monospace"
          fontSize="9"
          letterSpacing="2.5"
        >
          <text x="-132" y="126">HABIT</text>
          <text x="84" y="126" fill="#e01b3a">
            PROGRESS
          </text>
        </g>
      </g>
    </svg>
  );
}

function InterestArt({ type }: { type: Interest["visual"] }) {
  if (type === "stack") return <TechnologyArt />;
  if (type === "network") return <SystemsArt />;
  if (type === "pulse") return <HumanArt />;
  return <BusinessArt />;
}

/* --------------------------------------------------------------------------
   PANEL
   -------------------------------------------------------------------------- */

function InterestPanel({
  interest,
  index,
}: {
  interest: Interest;
  index: number;
}) {
  const panelRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const layoutClass = "min-h-[520px] md:col-span-1";

  // At md each card is one column of a two-column grid; at xl the grid switches
  // to four columns, so the longer titles scale down to stay inside the card
  // padding without changing the display typography.
  const titleSizeClass =
    "text-[clamp(2.5rem,4.7vw,4.7rem)] md:text-[clamp(1.55rem,calc(5vw_-_1.1rem),3.65rem)] xl:text-[clamp(1.45rem,2.25vw,2.05rem)]";

  /**
   * Pointer-driven light + a small 3D tilt.
   * We write CSS variables directly on the DOM node so moving the pointer does
   * not re-render React on every event. Mouse/pen only; touch is ignored.
   */
  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const panel = panelRef.current;
    if (!panel || prefersReducedMotion || event.pointerType !== "mouse") return;

    const rect = panel.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    panel.dataset.tilting = "true";
    panel.style.setProperty("--mx", `${(x * 100).toFixed(2)}%`);
    panel.style.setProperty("--my", `${(y * 100).toFixed(2)}%`);
    panel.style.setProperty("--ry", `${((x - 0.5) * 5).toFixed(2)}deg`);
    panel.style.setProperty("--rx", `${((y - 0.5) * -5).toFixed(2)}deg`);
  };

  const resetTilt = () => {
    const panel = panelRef.current;
    if (!panel) return;

    panel.dataset.tilting = "false";
    panel.style.setProperty("--rx", "0deg");
    panel.style.setProperty("--ry", "0deg");
    panel.style.setProperty("--mx", "50%");
    panel.style.setProperty("--my", "50%");
  };

  const titleAndCopy = (
    <>
      <h3
        className={cn(
          "interest-title font-display font-bold uppercase leading-[0.88] tracking-[-0.045em] text-ivory",
          titleSizeClass,
        )}
      >
        {interest.title}
      </h3>
      <p className="mt-5 max-w-[40ch] text-[0.95rem] leading-[1.75] text-smoke">
        {interest.description}
      </p>
    </>
  );

  const footer = (
    <div className="relative z-10 mt-8 flex items-center justify-between gap-4 border-t border-ivory/10 pt-5">
      <ul className="flex flex-wrap gap-x-4 gap-y-2">
        {interest.areas.map((area) => (
          <li
            key={area}
            className="flex items-center gap-2 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-smoke"
          >
            <span className="h-1 w-1 shrink-0 bg-crimson-hot" aria-hidden="true" />
            {area}
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <Reveal className={cn("h-full", layoutClass)} delay={(index % 2) * 0.08}>
      <article
        ref={panelRef}
        className={cn(
          "interest-panel tilt-card group flex h-full flex-col p-6 sm:p-8",
        )}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        onPointerCancel={resetTilt}
        data-panel={interest.visual}
      >
        <div className="panel-light" aria-hidden="true" />

        <div className="relative z-10 flex flex-1 flex-col">
          <header className="flex items-center justify-between gap-4">
            <span className="meta text-[0.625rem] text-crimson-ink">
              / {formatIndex(index)}
            </span>
            <span className="meta text-[0.625rem] text-ash-ink">
              {interest.kicker}
            </span>
          </header>
          <div className="mt-12 md:mt-16">{titleAndCopy}</div>
        </div>
        <div className="pointer-events-none relative mt-7 h-[230px] w-full sm:h-[270px] md:h-[200px] lg:h-[230px]">
          <div className="absolute inset-0 flex items-center justify-center">
            <InterestArt type={interest.visual} />
          </div>
        </div>

        {footer}
      </article>
    </Reveal>
  );
}

/**
 * SECTION 03 — EXPLORE / AREAS OF INTEREST
 * ----------------------------------------
 * Four equal cards, one per lens (Business & Strategy, Finance & Wealth,
 * Technology & Innovation, Human Performance).
 * Each card has the same anatomy: number, kicker, illustration, title,
 * description and four specific areas of interest. They read as four
 * interconnected parts of one multidisciplinary identity — no card is
 * visually dominant.
 *
 * Each panel reacts to the mouse with a soft crimson light and ±2.5° tilt.
 * All copy is always visible, so touch and keyboard visitors lose nothing.
 */
export function Interests() {
  return (
    <section
      id={section.id}
      aria-label={section.ariaLabel}
      className="relative overflow-hidden bg-obsidian py-[clamp(6.5rem,11vw,11rem)]"
    >
      <div className="shell relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-8">
          <SectionHeading
            className="lg:col-span-4"
            index={section.number}
            label={section.label}
            size="compact"
            title={
              <>
                <span className="block">FOUR LENSES.</span>
                <span className="block text-smoke/65">ONE WAY OF THINKING.</span>
              </>
            }
          />

          <Reveal delay={0.16} className="lg:col-span-4 lg:col-start-5 lg:pb-2">
            <p className="body-copy max-w-[46ch]">
              I don&apos;t see business, finance, technology and human
              performance as separate rooms. They are connected ways of
              understanding how things work, how people improve and how ideas
              become practical.
            </p>
          </Reveal>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:mt-12 md:grid-cols-2 md:gap-6 xl:grid-cols-4">
          {interests.map((interest, index) => (
            <InterestPanel key={interest.title} interest={interest} index={index} />
          ))}
        </div>

        <Reveal delay={0.1} className="mt-10 flex items-center gap-3 md:mt-12">
          <span className="h-px w-8 bg-crimson-hot" aria-hidden="true" />
          <p className="meta text-[0.625rem] tracking-[0.16em] text-ash-ink">
            Areas of exploration — not a list of masteries.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
