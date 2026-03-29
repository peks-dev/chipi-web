import type { Metadata } from "next";
import { cookies } from "next/headers";
import "@openuidev/react-ui/components.css";
import "./globals.css";
import Navbar from "@/components/layout/navbar";
import { ThemeProvider } from "@/components/layout/theme/ThemeProvider";
import { Outfit, Cormorant_Garamond } from "next/font/google";

const outfit = Outfit({
   subsets: ["latin"],
   weight: ["300", "400", "500", "600"],
   variable: "--font-geist-sans", // nombre que ya usas en globals.css
});

const cormorant = Cormorant_Garamond({
   subsets: ["latin"],
   weight: ["400", "600", "700"],
   style: ["normal", "italic"],
   variable: "--font-serif", // nombre que ya usas en globals.css
});

export const metadata: Metadata = {
   title: "chipi-chipi",
   description: "Tours minimalistas en la península mexicana.",
};

export default async function RootLayout({
   children,
}: Readonly<{
   children: React.ReactNode;
}>) {
   const cookieStore = await cookies();
   const themeCookie = cookieStore.get("theme")?.value;

   const htmlClass =
      themeCookie === "dark" ? "dark" : themeCookie === "light" ? "light" : "";

   return (
      <html
         lang="en"
         suppressHydrationWarning
         className={`${cormorant.variable} ${outfit.variable} h-full antialiased ${htmlClass}`}
      >
         <body className="min-h-screen bg-background text-foreground antialiased">
            <ThemeProvider>
               <div
                  id="app-scroll-container"
                  className="relative flex flex-col"
               >
                  <Navbar />
                  <main className="flex grow">{children}</main>
               </div>
            </ThemeProvider>
         </body>
      </html>
   );
}
