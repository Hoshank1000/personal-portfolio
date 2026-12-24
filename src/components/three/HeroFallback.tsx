/**
 * HeroFallback
 * ------------
 * A lightweight vector illustration of "The Threshold" that shows while the
 * WebGL scene loads — and stays on screen if WebGL is unavailable or fails.
 * Because it is plain SVG + gradients it costs almost nothing and works on
 * every device. Purely decorative (aria-hidden).
 */

type HeroFallbackProps = {
  /** Fade the fallback out once the real 3D scene is ready. */
  hidden?: boolean;
};

export function HeroFallback({ hidden = false }: HeroFallbackProps) {
  return (
    <div
      className="hero-fallback"
      data-hidden={hidden ? "true" : "false"}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 600 640"
        className="h-[94%] w-[94%] max-w-[680px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="hf-steel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#d4cdc5" stopOpacity="0.9" />
            <stop offset="0.3" stopColor="#575253" stopOpacity="0.7" />
            <stop offset="0.58" stopColor="#a59d96" stopOpacity="0.85" />
            <stop offset="0.82" stopColor="#2f2c2d" stopOpacity="0.75" />
            <stop offset="1" stopColor="#161516" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="hf-dark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#6a6462" stopOpacity="0.65" />
            <stop offset="0.45" stopColor="#272526" stopOpacity="0.8" />
            <stop offset="1" stopColor="#0e0d0e" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="hf-rim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ff425b" />
            <stop offset="0.45" stopColor="#c8102e" stopOpacity="0.35" />
            <stop offset="1" stopColor="#f2f0ed" stopOpacity="0.6" />
          </linearGradient>
          <radialGradient id="hf-core" cx="0.36" cy="0.3" r="0.78">
            <stop offset="0" stopColor="#ff8896" />
            <stop offset="0.22" stopColor="#e01b3a" />
            <stop offset="0.62" stopColor="#8e0c1f" />
            <stop offset="1" stopColor="#32060d" />
          </radialGradient>
          <filter id="hf-blur" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="34" />
          </filter>
          <filter id="hf-soft" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>

        {/* Warm crimson light pooling behind the sculpture */}
        <ellipse
          cx="322"
          cy="332"
          rx="165"
          ry="230"
          fill="#c8102e"
          opacity="0.42"
          filter="url(#hf-blur)"
        />
        <ellipse
          cx="260"
          cy="210"
          rx="72"
          ry="95"
          fill="#3a111a"
          opacity="0.7"
          filter="url(#hf-blur)"
        />

        <g transform="translate(300 322)">
          {/* Back frames */}
          <g transform="rotate(-34) translate(-16 14)">
            <rect
              x="-84"
              y="-144"
              width="168"
              height="288"
              rx="38"
              stroke="url(#hf-dark)"
              strokeWidth="15"
              opacity="0.8"
            />
            <rect
              x="-84"
              y="-144"
              width="168"
              height="288"
              rx="38"
              stroke="url(#hf-steel)"
              strokeWidth="2.5"
              opacity="0.6"
            />
          </g>

          <g transform="rotate(-22) translate(-10 8)">
            <rect
              x="-112"
              y="-172"
              width="224"
              height="344"
              rx="48"
              stroke="url(#hf-steel)"
              strokeWidth="19"
              opacity="0.55"
            />
            <rect
              x="-112"
              y="-172"
              width="224"
              height="344"
              rx="48"
              stroke="#090909"
              strokeWidth="4"
              opacity="0.65"
            />
          </g>

          <g transform="rotate(-9) translate(-4 4)">
            <rect
              x="-136"
              y="-180"
              width="272"
              height="360"
              rx="54"
              stroke="url(#hf-dark)"
              strokeWidth="23"
            />
            <rect
              x="-136"
              y="-180"
              width="272"
              height="360"
              rx="54"
              stroke="url(#hf-steel)"
              strokeWidth="3"
              opacity="0.8"
            />
          </g>

          {/* Crimson core inside the structure */}
          <ellipse cx="8" cy="4" rx="54" ry="58" fill="#c8102e" opacity="0.5" filter="url(#hf-soft)" />
          <circle cx="8" cy="4" r="44" fill="url(#hf-core)" />
          <path
            d="M-18 -8 A34 34 0 0 1 22 -26"
            stroke="#ffd9de"
            strokeOpacity="0.65"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Front frames */}
          <g transform="rotate(7) translate(6 -2)">
            <rect
              x="-128"
              y="-156"
              width="256"
              height="312"
              rx="50"
              stroke="url(#hf-steel)"
              strokeWidth="21"
              opacity="0.72"
            />
            <rect
              x="-128"
              y="-156"
              width="256"
              height="312"
              rx="50"
              stroke="#090909"
              strokeWidth="4"
              opacity="0.6"
            />
          </g>

          <g transform="rotate(21) translate(14 -8)">
            <rect
              x="-100"
              y="-132"
              width="200"
              height="264"
              rx="42"
              stroke="url(#hf-dark)"
              strokeWidth="18"
              opacity="0.9"
            />
            <rect
              x="-100"
              y="-132"
              width="200"
              height="264"
              rx="42"
              stroke="url(#hf-steel)"
              strokeWidth="2.5"
              opacity="0.75"
            />
          </g>

          <g transform="rotate(36) translate(22 -14)">
            <rect
              x="-68"
              y="-104"
              width="136"
              height="208"
              rx="34"
              stroke="url(#hf-steel)"
              strokeWidth="15"
              opacity="0.68"
            />
            <rect
              x="-68"
              y="-104"
              width="136"
              height="208"
              rx="34"
              stroke="url(#hf-rim)"
              strokeWidth="1.5"
              opacity="0.55"
            />
          </g>

          {/* Slender orbit ring */}
          <g transform="rotate(-38)">
            <ellipse
              cx="0"
              cy="0"
              rx="248"
              ry="82"
              stroke="url(#hf-rim)"
              strokeWidth="2"
              opacity="0.75"
            />
            <ellipse
              cx="0"
              cy="2"
              rx="247"
              ry="83"
              stroke="url(#hf-steel)"
              strokeWidth="1"
              opacity="0.5"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
