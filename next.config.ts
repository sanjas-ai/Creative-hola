import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 828, 1080, 1280, 1600, 1920, 2560],
  },
  async redirects() {
    return [
      { source: "/documentation", destination: "/", permanent: true },
      // Article renamed to an evergreen URL (content refreshed for 2027)
      { source: "/blog/2025-SEO-en-Palma-de-Mallorca-2025", destination: "/blog/seo-en-palma-de-mallorca", permanent: true },
      { source: "/en/blog/2025-SEO-en-Palma-de-Mallorca-2025", destination: "/en/blog/seo-en-palma-de-mallorca", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:all*(svg|jpg|jpeg|png|webp|avif|woff2)",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
