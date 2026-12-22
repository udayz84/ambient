import type { NextConfig } from "next";

const strapiUrlStr = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1338";
let strapiUrl: URL;
try {
  strapiUrl = new URL(strapiUrlStr);
} catch {
  strapiUrl = new URL("http://localhost:1338");
}

const nextConfig: NextConfig = {
  env: {
    AZURE_ASSETS_PUBLIC_URL: process.env.AZURE_ASSETS_PUBLIC_URL || "",
  },
  // Heavy media (AppForge videos, model-zoo imagery) is served from /public
  // with versioned filenames — cache immutably so repeat visits play from
  // disk instead of re-downloading 13–18MB.
  async headers() {
    return [
      {
        source: "/videos/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/model-zoo/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/case-studies",
        destination: "/#case-studies",
        permanent: false,
      },
      {
        source: "/casestudies",
        destination: "/#case-studies",
        permanent: false,
      },
      {
        source: "/developers",
        destination: "/developer",
        permanent: true,
      },
      // NOTE: /evk and /dvk both serve the eval-kit page. Azure has a
      // platform-level rule 301ing /dvk -> /evk, so /evk is the canonical
      // URL — do NOT add a reverse redirect here (it loops).
      {
        source: "/developers/:path*",
        destination: "/developer/:path*",
        permanent: true,
      },
      {
        source: "/electronica-munich-2026",
        destination: "/CES-2027",
        permanent: true,
      },

      // ---------------------------------------------------------------------
      // Legacy URL 301 map (Pointer 8 — GA4 404 audit, sheet P1-15 + P0-03).
      // Specific rules MUST stay above the generic "/blogs/:slug" rule.
      // ---------------------------------------------------------------------
      { source: "/career", destination: "/careers", statusCode: 301 },
      { source: "/career.html", destination: "/careers", statusCode: 301 },
      { source: "/news-media", destination: "/news-listing", statusCode: 301 },
      { source: "/news.html", destination: "/news-listing", statusCode: 301 },
      { source: "/news-listing.", destination: "/news-listing", statusCode: 301 },
      { source: "/trash/old-news-media", destination: "/news-listing", statusCode: 301 },
      { source: "/application", destination: "/applications", statusCode: 301 },
      { source: "/developer/application", destination: "/applications", statusCode: 301 },
      { source: "/blogs", destination: "/news-listing", statusCode: 301 },
      {
        // Article was renamed after publication (sheet: 301 to the new slug).
        source:
          "/blogs/ai-the-real-deal-or-just-marketing-hype---insights-from-our-ceo",
        destination: "/article/ai-the-real-deal-or-just-another-hype-cycle",
        statusCode: 301,
      },
      {
        // No matching article on the site (sheet: /news-listing or /partners).
        source:
          "/blogs/ambient-scientific-introduces-partner-ecosystem-with-breakthrough-ai-processor-platform-digant-ai",
        destination: "/news-listing",
        statusCode: 301,
      },
      // Generic catch-all: every remaining old /blogs/<slug> maps 1:1 to its
      // /article/<slug> page (covers ~20 entries from the GA4 audit).
      { source: "/blogs/:slug", destination: "/article/:slug", statusCode: 301 },
      { source: "/aboutus.html", destination: "/company", statusCode: 301 },
      { source: "/about-us.html", destination: "/company", statusCode: 301 },
      { source: "/about-us", destination: "/company", statusCode: 301 },
      { source: "/about", destination: "/company", statusCode: 301 },
      { source: "/ceo.html", destination: "/company", statusCode: 301 },
      { source: "/team", destination: "/company", statusCode: 301 },
      { source: "/contactus.html", destination: "/contact", statusCode: 301 },
      { source: "/product.html", destination: "/product", statusCode: 301 },
      { source: "/technology.html", destination: "/technology", statusCode: 301 },
      { source: "/index.html", destination: "/", statusCode: 301 },
      { source: "/terms-of-service", destination: "/terms-conditions", statusCode: 301 },
      { source: "/trash/resources", destination: "/resources", statusCode: 301 },
      {
        // Old Embedded World event page — no article exists; send to news.
        source: "/embeddedworld2026",
        destination: "/news-listing",
        statusCode: 301,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/evk",
        destination: "/dvk",
      },
    ];
  },
  // Strapi redirects are now handled dynamically by src/middleware.ts
  // so they take effect immediately without needing a rebuild/restart.
  images: {
    // Next.js 16 blocks image optimization for local/private IPs by default.
    // Strapi runs on localhost:1338, so this is required for `next/image`
    // to optimize CMS images in dev (and any local-IP Strapi deployment).
    // See: node_modules/next/dist/docs/01-app/02-guides/upgrading/version-16.md
    dangerouslyAllowLocalIP: true,
    remotePatterns: [
      {
        protocol: strapiUrl.protocol.replace(":", "") as "http" | "https",
        hostname: strapiUrl.hostname,
        port: strapiUrl.port,
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "1338",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "1338",
      },
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  experimental: {
    agentUpgrade: "security",
  },
};

export default nextConfig;
