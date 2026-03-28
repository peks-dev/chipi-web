import type { Metadata } from "next";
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

export default function RootLayout({
   children,
}: Readonly<{
   children: React.ReactNode;
}>) {
   return (
      <html
         lang="en"
         suppressHydrationWarning
         className={`${cormorant.variable} ${outfit.variable} h-full antialiased`}
      >
         <body className="h-screen bg-background text-foreground antialiased">
            <ThemeProvider>
               <div
                  id="app-scroll-container"
                  className="relative flex h-full max-h-full flex-col overflow-scroll"
               >
                  <Navbar />
                  <main className="flex grow">{children}</main>
               </div>
            </ThemeProvider>
         </body>
      </html>
   );
}
