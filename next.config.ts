import type { NextConfig } from "next";

const nextConfig: NextConfig = {
   allowedDevOrigins: ["10.0.0.21", "10.255.126.75"],
   serverExternalPackages: ["@lmnr-ai/lmnr"],
   // Wrangler bundles the "browser" build of OpenTelemetry (used by Laminar),
   // which Next.js doesn't trace because it only follows the Node.js one.
   outputFileTracingIncludes: {
      "/api/chat": ["./node_modules/@opentelemetry/*/build/src/**/browser/**/*.js"],
   },
   images: {
      remotePatterns: [
         {
            protocol: "https",
            hostname: "ysblymllrnrritjkfrvd.supabase.co",
         },
      ],
      formats: ["image/avif", "image/webp"],
      minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
   },
};

export default nextConfig;
