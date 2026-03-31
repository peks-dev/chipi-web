"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import TourStep from "./TourStep";

gsap.registerPlugin(ScrollTrigger);

gsap.config({
   force3D: true,
});

const STEPS = [
   {
      number: "1",
      label: "departure",
      description: "I pick you up wherever you are",
   },
   {
      number: "2",
      label: "main destination",
      description: "no rush, enjoy to the fullest",
   },
   {
      number: "3",
      label: "nearby place",
      description: "interesting site or natural beauty",
   },
   {
      number: "4",
      label: "local food",
      description: "a break to savor the area",
   },
   {
      number: "5",
      label: "return to Mérida",
      description: "your afternoon free in the city",
   },
];

const STEP_IMAGES = [
   {
      mobile: "/assets/steps/step-1-mobile.webp",
      desktop: "/assets/steps/step-1-desktop.webp",
   },
   {
      mobile: "/assets/steps/step-2-mobile.webp",
      desktop: "/assets/steps/step-2-desktop.webp",
   },
   {
      mobile: "/assets/steps/step-3-mobile.webp",
      desktop: "/assets/steps/step-3-desktop.webp",
   },
   {
      mobile: "/assets/steps/step-4-mobile.webp",
      desktop: "/assets/steps/step-4-desktop.webp",
   },
   {
      mobile: "/assets/steps/step-5-mobile.webp",
      desktop: "/assets/steps/step-5-desktop.webp",
   },
];

export default function PrivateTourSection() {
   const containerRef = useRef<HTMLDivElement>(null);
   const stepsRef = useRef<HTMLLIElement[]>([]);
   const imgRefs = useRef<(HTMLDivElement | null)[]>([]);

   useGSAP(
      () => {
         const container = containerRef.current;
         const steps = stepsRef.current;
         const images = imgRefs.current;

         if (!container || !steps.length) return;

         const SEGMENT = 1 / STEPS.length;

         // ── Estado inicial ─────────────────────────────

         steps.forEach((step) => {
            const label = step.querySelector(".step-label");
            const desc = step.querySelector(".step-description");

            if (label) gsap.set(label, { opacity: 0, y: 20 });
            if (desc) gsap.set(desc, { opacity: 0, y: 20 });
         });

         // Todas las imágenes ocultas
         images.forEach((el) => {
            if (el) gsap.set(el, { opacity: 0, scale: 1.05 });
         });

         // ── Timeline ─────────────────────────────────

         const tl = gsap.timeline({
            scrollTrigger: {
               trigger: container,
               pin: true,
               start: "top top",
               end: "+=120%",
               scrub: true,
               invalidateOnRefresh: true,
            },
         });

         // ── STEP 1 ──────────────────────────────────

         const step0 = steps[0];

         tl.to(
            [
               step0.querySelector(".step-label"),
               step0.querySelector(".step-description"),
            ],
            {
               opacity: 1,
               y: 0,
               duration: SEGMENT * 0.4,
               ease: "power3.out",
            },
            0,
         );

         // Imagen 1 entra junto con step 1
         tl.to(
            images[0],
            {
               opacity: 1,
               scale: 1,
               duration: SEGMENT * 0.6,
               ease: "power2.out",
            },
            0,
         );

         // ── STEPS 2–5 ───────────────────────────────

         steps.slice(1).forEach((step, i) => {
            const label = step.querySelector(".step-label");
            const desc = step.querySelector(".step-description");

            const pos = (i + 1) * SEGMENT + 0.05;

            tl.to(
               [label, desc],
               {
                  opacity: 1,
                  y: 0,
                  duration: SEGMENT * 0.4,
                  ease: "power3.out",
               },
               pos,
            );

            const current = images[i + 1];
            const prev = images[i];

            if (prev) {
               tl.to(
                  prev,
                  {
                     opacity: 0,
                     scale: 0.98,
                     duration: SEGMENT * 0.4,
                     ease: "power2.out",
                  },
                  pos,
               );
            }

            if (current) {
               tl.to(
                  current,
                  {
                     opacity: 1,
                     scale: 1,
                     duration: SEGMENT * 0.6,
                     ease: "power2.out",
                  },
                  pos,
               );
            }
         });

         ScrollTrigger.refresh();
      },
      { scope: containerRef },
   );

   return (
      <section className="w-full">
         <div
            ref={containerRef}
            className="h-screen flex flex-col justify-center px-6 py-7 md:px-20"
         >
            <header>
               <span className="text-xs md:text-sm font-semibold uppercase tracking-[0.28em]">
                  private tour
               </span>
               <h2 className="font-bold mb-5 text-4xl md:text-5xl lg:text-6xl capitalize">
                  how we travel
               </h2>
            </header>
            {/* ── IMAGEN (UN SOLO CONTENEDOR) ── */}
            <div className="flex flex-col lg:flex-row-reverse gap-8 lg:items-center lg:justify-center">
               {/* ── IMAGEN ── */}
               <div className="relative h-38 lg:h-[70vh] lg:w-80 xl:w-96 shrink-0 rounded-lg overflow-hidden bg-surface">
                  {STEP_IMAGES.map((img, i) => (
                     <div
                        key={i}
                        ref={(el) => {
                           imgRefs.current[i] = el;
                        }}
                        className="absolute inset-0 will-change-opacity"
                     >
                        <picture className="block w-full h-full relative">
                           <source
                              media="(min-width: 1024px)"
                              srcSet={img.desktop}
                           />
                           <Image
                              src={img.mobile}
                              alt={`Tour step ${i + 1}`}
                              fill
                              sizes="(min-width: 1024px) 384px, 100vw"
                              priority={i === 0}
                              className="object-cover"
                           />
                        </picture>
                     </div>
                  ))}
               </div>

               {/* ── LISTA ── */}
               <ol className="flex flex-col gap-1 lg:gap-3 max-w-125 lg:flex-1">
                  {STEPS.map((step, i) => (
                     <TourStep
                        key={step.label}
                        ref={(el) => {
                           if (el) stepsRef.current[i] = el;
                        }}
                        number={step.number}
                        label={step.label}
                        description={step.description}
                        isLast={i === STEPS.length - 1}
                     />
                  ))}
               </ol>
            </div>
         </div>
      </section>
   );
}
