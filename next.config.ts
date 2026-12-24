import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Project covers request quality={88} for crisp editorial captures.
    // Next 16 only allows qualities that are listed here.
    qualities: [75, 88],
  },
};

export default nextConfig;
