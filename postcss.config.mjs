// Tailwind CSS v4 runs as a PostCSS plugin. Keep the plugin as a string so
// PostCSS loads it natively (importing it directly makes bundlers try to bundle
// Tailwind's native binaries).
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
