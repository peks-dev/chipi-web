"use client";

import { Button } from "@/components/layout/Button";
import { useLocale } from "@/i18n/LocaleProvider";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";

export default function Hero() {
   const { dictionary } = useLocale();
   const containerRef = useRef<HTMLElement>(null);

   useEffect(() => {
      if (!containerRef.current) return;

      const items = containerRef.current.querySelectorAll<HTMLElement>(
         '[data-welcome-hero="item"]',
      );

      const reduceMotion = window.matchMedia(
         "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reduceMotion) {
         gsap.set(items, {
            opacity: 1,
            filter: "blur(0px)",
         });
         return;
      }

      const ctx = gsap.context(() => {
         gsap.set(items, { filter: "blur(10px)" });
         gsap.to(items, {
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.75,
            ease: "power3.out",
            stagger: 0.1,
            clearProps: "filter",
         });
      }, containerRef);

      return () => ctx.revert();
   }, []);

   return (
      <header
         ref={containerRef}
         className="flex flex-col items-center gap-3 px-2 text-center sm:px-0 md:gap-4"
      >
         <p
            data-welcome-hero="item"
            className="uppercase tracking-[0.3em] opacity-0 text-sm font-semibold"
         >
            {dictionary.landing.hero.brand}
         </p>
         <h1
            data-welcome-hero="item"
            className="text-[4.5rem] leading-none uppercase tracking-[0.08em] opacity-0 sm:text-[6rem] md:text-[7.5rem] lg:text-[9rem]"
         >
            {dictionary.landing.hero.title}
         </h1>
         <p
            data-welcome-hero="item"
            className=" text-[1.9rem] leading-none text-balance opacity-0 sm:max-w-none sm:text-[2.8rem] md:text-[3.75rem] lg:text-[4.5rem]"
         >
            {dictionary.landing.hero.subtitle}
         </p>
         <nav className="mt-4 flex w-full max-w-5xl flex-col items-stretch gap-3 sm:mt-5 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4 md:gap-5">
            <Link
               href="/tours"
               data-welcome-hero="item"
               className="w-full opacity-0 sm:w-auto"
            >
               <Button className="w-full sm:w-auto">
                  {dictionary.landing.hero.toursCta}
               </Button>
            </Link>
            <Link
               href="/travel-designer"
               data-welcome-hero="item"
               className="w-full opacity-0 sm:w-auto"
            >
               <Button variant="secondary" className="w-full sm:w-auto">
                  {dictionary.landing.hero.designerCta}
               </Button>
            </Link>
         </nav>
      </header>
   );
}
