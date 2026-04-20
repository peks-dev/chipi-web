"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Button } from "@/components/layout/Button";

export default function NotFound() {
   const containerRef = useRef<HTMLDivElement>(null);

   useEffect(() => {
      const ctx = gsap.context(() => {
         gsap.fromTo(
            ".nf-hero",
            { opacity: 0, y: 48, filter: "blur(12px)" },
            {
               opacity: 1,
               y: 0,
               filter: "blur(0px)",
               duration: 1.1,
               ease: "power3.out",
            },
         );

         gsap.fromTo(
            ".nf-text",
            { opacity: 0, y: 20 },
            {
               opacity: 1,
               y: 0,
               duration: 0.8,
               ease: "power3.out",
               stagger: 0.12,
               delay: 0.5,
            },
         );
      }, containerRef);

      return () => ctx.revert();
   }, []);

   return (
      <div
         ref={containerRef}
         className="relative min-h-screen bg-background flex flex-col items-center justify-center overflow-hidden px-6 w-full"
      >
         <div className="flex flex-col items-center text-center w-full max-w-md sm:max-w-lg">
            <h1 className="nf-hero font-serif font-bold leading-none tracking-tighter select-none text-[7rem] sm:text-[10rem] md:text-[13rem] text-button/20 mb-6 sm:mb-8">
               404
            </h1>

            <h2 className="nf-text font-serif text-2xl sm:text-3xl font-semibold text-foreground leading-tight mb-4">
               Parece que te perdiste
            </h2>

            <p className="nf-text text-foreground/55 text-sm sm:text-base leading-relaxed max-w-[28ch] sm:max-w-[36ch] mb-10 sm:mb-12">
               Esta página no existe, fue movida o aún está por descubrir — como
               los secretos ocultos en los cenotes de Yucatán.
            </p>

            <div className="nf-text">
               <Link href="/">
                  <Button variant="primary" size="md">
                     Volver al inicio
                  </Button>
               </Link>
            </div>
         </div>
      </div>
   );
}
