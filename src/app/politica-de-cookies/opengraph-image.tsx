import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = {
   width: 1200,
   height: 630,
};

export const alt = "chipi-chipi - Política de Cookies";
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
               backgroundColor: "#5C4A3A",
               background: "linear-gradient(180deg, #5C4A3A 0%, #4A3A2A 100%)",
               padding: "60px",
            }}
         >
            <div
               style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "rgba(255, 255, 255, 0.06)",
                  borderRadius: "24px",
                  padding: "48px 64px",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
               }}
            >
               <div
                  style={{
                     fontSize: "28px",
                     color: "rgba(255, 255, 255, 0.6)",
                     fontWeight: "600",
                     letterSpacing: "0.15em",
                     textTransform: "uppercase",
                     marginBottom: "20px",
                  }}
               >
                  Legal
               </div>
               <div
                  style={{
                     fontSize: "56px",
                     fontWeight: "600",
                     color: "white",
                     letterSpacing: "-0.02em",
                     marginBottom: "16px",
                  }}
               >
                  Política de Cookies
               </div>
               <div
                  style={{
                     fontSize: "24px",
                     color: "rgba(255, 255, 255, 0.7)",
                     textAlign: "center",
                     maxWidth: "600px",
                     lineHeight: "1.3",
                  }}
               >
                  Información sobre el uso de cookies en chipi-chipi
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
