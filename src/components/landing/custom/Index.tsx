"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
// svgs components
import {
   MayaFigure1,
   MayaFigure2,
   MayaFigure3,
} from "@/components/layout/svgs";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const OPTIONS = [
   {
      title: "Modify destinations",
      text: "Add, remove, or create a route from scratch tailored to you.",
      icon: MayaFigure1,
   },
   {
      title: "Change the meal",
      text: "Choose another restaurant or go to one you have in mind.",
      icon: MayaFigure2,
   },
   {
      title: "Adjust schedules",
      text: "Set the time at each place, including departure and duration.",
      icon: MayaFigure3,
   },
];

// ── Tunea estos valores para controlar la velocidad ───────────────────────────
const SCROLL_HEIGHT = "220vh"; // altura total del wrapper = espacio de scroll disponible
const CARD_SPACING = 0.7; // separación entre entradas en el timeline (más bajo = más rápido)
const SCRUB = 0.6; // suavizado del scroll: 0 = instantáneo, 2 = muy suave/lento
// ─────────────────────────────────────────────────────────────────────────────

export default function CustomSection() {
   const wrapperRef = useRef<HTMLDivElement>(null);
   const cardsRef = useRef<(HTMLLIElement | null)[]>([]);

   useGSAP(
      () => {
         const cards = cardsRef.current.filter(Boolean) as HTMLLIElement[];

         gsap.set(cards, { yPercent: 120, opacity: 0 });

         const tl = gsap.timeline({
            scrollTrigger: {
               trigger: wrapperRef.current,
               start: "top top",
               end: "bottom bottom",
               scrub: SCRUB,
            },
         });

         cards.forEach((card, i) => {
            const at = i * CARD_SPACING;

            // Esta card sube desde abajo
            tl.to(
               card,
               {
                  yPercent: 0,
                  opacity: 1,
                  duration: 0.7,
                  ease: "power2.out",
               },
               at,
            );

            // Las cards anteriores retroceden dando sensación de stack
            cards.slice(0, i).forEach((prevCard, j) => {
               const depth = i - j;
               tl.to(
                  prevCard,
                  {
                     scale: 1 - depth * 0.05,
                     y: -depth * 16,
                     duration: 0.7,
                     ease: "power2.out",
                  },
                  at,
               );
            });
         });
      },
      { scope: wrapperRef }, // reemplaza gsap.context() + cleanup automático
   );

   return (
      <div ref={wrapperRef} style={{ height: SCROLL_HEIGHT }}>
         <section className="sticky top-0 h-screen overflow-hidden">
            <div className="h-full flex flex-col justify-center items-center gap-8 px-4">
               <header className="flex flex-col items-center gap-2 z-10">
                  <span className="text-xs md:text-sm font-semibold uppercase tracking-[0.28em]">
                     tour a medida
                  </span>
                  <h2 className="font-bold text-4xl md:text-5xl lg:text-6xl capitalize text-center">
                     customize your aventure
                  </h2>
                  <p className="text-center">
                     this is your trip, we build it together
                  </p>
               </header>

               <ul
                  className="relative w-full max-w-xl list-none mt-5"
                  style={{ height: "240px" }}
               >
                  {OPTIONS.map((e, i) => (
                     <li
                        key={i}
                        ref={(el) => {
                           cardsRef.current[i] = el;
                        }}
                        className="absolute inset-0 flex flex-col border-2 rounded-2xl p-6 gap-2 bg-background-top border-border justify-end"
                        style={{
                           zIndex: i + 1,
                           willChange: "transform, opacity",
                        }}
                     >
                        <figure className="h-18 w-18 mb-auto">
                           {<e.icon />}
                        </figure>
                        <span className="text-3xl opacity-40 font-semibold uppercase tracking-[0.28em] absolute top-5 right-5">
                           0{i + 1}
                        </span>
                        <h3 className="text-4xl font-bold">{e.title}</h3>
                        <p className="text-base lg:text-[19px]">{e.text}</p>
                     </li>
                  ))}
               </ul>
            </div>
         </section>
      </div>
   );
}
