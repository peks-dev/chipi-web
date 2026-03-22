import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@openuidev/react-ui/components.css";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";

const geistSans = Geist({
   variable: "--font-geist-sans",
   subsets: ["latin"],
});

const geistMono = Geist_Mono({
   variable: "--font-geist-mono",
   subsets: ["latin"],
});

export const metadata: Metadata = {
   title: "Península Tours Studio",
   description:
      "Website exploratorio de tours y experiencias en la península mexicana.",
};

export default function RootLayout({
   children,
}: Readonly<{
   children: React.ReactNode;
}>) {
   return (
      <html
         lang="en"
         className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      >
         <body className="h-screen bg-background text-foreground antialiased">
            <div className="flex max-h-full h-full flex-col relative">
               <Navbar />
               <main className="flex grow">{children}</main>
            </div>
         </body>
      </html>
   );
}
