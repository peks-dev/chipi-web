import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = {
   width: 1200,
   height: 630,
};

export const alt = "chipi-chipi - Mapa de destinos en Yucatán";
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
               backgroundColor: "#1E1208",
               background: "linear-gradient(180deg, #1E1208 0%, #3D2B1F 100%)",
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
                  border: "1px solid rgba(255, 194, 82, 0.25)",
               }}
            >
               <div
                  style={{
                     fontSize: "28px",
                     color: "#C4905A",
                     fontWeight: "600",
                     letterSpacing: "0.15em",
                     textTransform: "uppercase",
                     marginBottom: "20px",
                  }}
               >
                  Exploración
               </div>
               <div
                  style={{
                     fontSize: "64px",
                     fontWeight: "600",
                     color: "white",
                     letterSpacing: "-0.02em",
                     marginBottom: "16px",
                  }}
               >
                  Mapa
               </div>
               <div
                  style={{
                     fontSize: "26px",
                     color: "rgba(255, 255, 255, 0.75)",
                     textAlign: "center",
                     maxWidth: "700px",
                     lineHeight: "1.3",
                  }}
               >
                  Explora visualmente los destinos de la Península de Yucatán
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
