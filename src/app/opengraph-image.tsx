import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = {
   width: 1200,
   height: 630,
};

export const alt = "chipi-chipi - Tours minimalistas en la península mexicana";
export const contentType = "image/png";

export default async function Image() {
   const GeistRegular = await readFile(
      join(process.cwd(), "node_modules/next/dist/compiled/@vercel/og/Geist-Regular.ttf"),
   );

   return new ImageResponse(
      (
         <div
            style={{
               height: "100%",
               width: "100%",
               display: "flex",
               flexDirection: "column",
               alignItems: "center",
               justifyContent: "center",
               backgroundColor: "#3A6351",
               background: "linear-gradient(180deg, #3A6351 0%, #2D4A3E 100%)",
               padding: "60px",
            }}
         >
            <div
               style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "rgba(255, 255, 255, 0.08)",
                  borderRadius: "24px",
                  padding: "48px 64px",
                  border: "1px solid rgba(255, 255, 255, 0.15)",
               }}
            >
               <div
                  style={{
                     fontSize: "72px",
                     fontWeight: "600",
                     color: "white",
                     letterSpacing: "-0.02em",
                     marginBottom: "16px",
                  }}
               >
                  chipi-chipi
               </div>
               <div
                  style={{
                     fontSize: "28px",
                     color: "rgba(255, 255, 255, 0.8)",
                     textAlign: "center",
                     maxWidth: "700px",
                     lineHeight: "1.3",
                  }}
               >
                  Tours minimalistas en la península mexicana
               </div>
            </div>
         </div>
      ),
      {
         ...size,
         fonts: [
            {
               name: "Geist",
               data: GeistRegular,
               weight: 400,
               style: "normal",
            },
            {
               name: "Geist",
               data: GeistRegular,
               weight: 600,
               style: "normal",
            },
         ],
      },
   );
}
