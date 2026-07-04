import type { Metadata } from "next";
import { cookies } from "next/headers";
import "@openuidev/react-ui/components.css";
import "./globals.css";
import Navbar from "@/components/layout/navbar";
import { UmamiAnalytics } from "@/components/analytics/UmamiAnalytics";
import { PrivacyConsentBanner } from "@/components/privacy/PrivacyConsentBanner";
import { ThemeProvider } from "@/components/layout/theme/ThemeProvider";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import { LOCALE_COOKIE_NAME } from "@/i18n/config";
import { getRequestLocale } from "@/i18n/server";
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
   metadataBase: "https://chipi-chipi.com",
   title: {
      default: "chipi-chipi",
      template: "%s | chipi-chipi",
   },
   description: "Tours minimalistas en la península mexicana.",
   openGraph: {
      type: "website",
      siteName: "chipi-chipi",
      title: "chipi-chipi",
      description: "Tours minimalistas en la península mexicana.",
      images: [
         {
            url: "/seo/home.webp",
            width: 1200,
            height: 630,
            alt: "chipi-chipi - Tours minimalistas en la península mexicana",
         },
      ],
   },
   twitter: {
      card: "summary_large_image",
      title: "chipi-chipi",
      description: "Tours minimalistas en la península mexicana.",
      images: ["/seo/home.webp"],
   },
   icons: {
      icon: "/favicon.svg",
   },
};

export default async function RootLayout({
   children,
}: Readonly<{
   children: React.ReactNode;
}>) {
   const cookieStore = await cookies();
   const themeCookie = cookieStore.get("theme")?.value;
   const localeCookie = cookieStore.get(LOCALE_COOKIE_NAME)?.value;
   const locale = localeCookie === "en" || localeCookie === "es"
      ? localeCookie
      : await getRequestLocale();

   const htmlClass =
      themeCookie === "dark" ? "dark" : themeCookie === "light" ? "light" : "";

   return (
       <html
          lang={locale}
          suppressHydrationWarning
          className={`${cormorant.variable} ${outfit.variable} h-full antialiased scrollbar-hidden ${htmlClass}`}
       >
         <body className="min-h-screen bg-background text-foreground antialiased selection:bg-foreground selection:text-background">
            <LocaleProvider initialLocale={locale}>
               <ThemeProvider>
                  <div
                     id="app-scroll-container"
                     className="relative flex flex-col"
                  >
                     <Navbar />
                     <main className="flex grow">{children}</main>
                  </div>
                  <PrivacyConsentBanner />
               </ThemeProvider>
            </LocaleProvider>
            <UmamiAnalytics />
         </body>
      </html>
   );
}
