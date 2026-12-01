import type { NextConfig } from "next";

// Dru's private Life OS is a separate app (akadru/dru-life-os). The website only
// forwards these paths to it; no personal data or code lives in this repo.
const LIFE_OS = "https://dru-life-os.vercel.app";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: "/life", destination: `${LIFE_OS}/life` },
      { source: "/life/:path*", destination: `${LIFE_OS}/life/:path*` },
      { source: "/api/life/:path*", destination: `${LIFE_OS}/api/life/:path*` },
      { source: "/life-static/:path*", destination: `${LIFE_OS}/life-static/:path*` },
    ];
  },
  async redirects() {
    return [
      {
        source: "/blog/claude-runs-xood-commercial",
        destination: "/blog/how-i-run-multiple-businesses-with-claude",
        permanent: true,
      },
      {
        // Newsletter retired 2026-07-06 — Dru does not run one.
        source: "/newsletter",
        destination: "/blog",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
