import type { NextConfig } from "next";

const nextConfig: NextConfig = {
   allowedDevOrigins: ["10.0.0.21", "10.255.126.75"],
   images: {
      remotePatterns: [
         {
            protocol: "https",
            hostname: "ysblymllrnrritjkfrvd.supabase.co",
         },
      ],
   },
};

export default nextConfig;
