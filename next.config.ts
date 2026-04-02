import type { NextConfig } from "next";

const nextConfig: NextConfig = {
   images: {
      remotePatterns: [
         {
            protocol: "https",
            hostname: "ysblymllrnrritjkfrvd.supabase.co",
         },
      ],
   },
};

module.exports = {
   allowedDevOrigins: ["10.0.0.21"],
};

export default nextConfig;
