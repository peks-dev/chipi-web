"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLocale } from "@/i18n/LocaleProvider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// ─── Data ────────────────────────────────────────────────────────────────

const BENEFIT_COLORS = ["bg-cenote", "bg-museo", "bg-ruinas"];

// ─── Sub-components ──────────────────────────────────────────────────────

function BenefitItem({ label, color }: { label: string; color: string }) {
   return (
      <li className="flex items-center gap-3">
         <span className={`w-2 h-2 rounded-full shrink-0 ${color}`} />
         <p className="text-[20px] lg:text-2xl">{label}</p>
      </li>
   );
}

// ─── Section ─────────────────────────────────────────────────────────────

export default function SharedSection() {
   const { dictionary } = useLocale();
   const shared = dictionary.landing.shared;
   const sectionRef = useRef(null);
   const imageRef = useRef(null);

   useGSAP(
      () => {
         gsap.to(imageRef.current, {
            yPercent: -20,
            ease: "none",
            scrollTrigger: {
               trigger: sectionRef.current,
               start: "top center",
               end: "bottom center",
               scrub: 1,
            },
         });
      },
      { scope: sectionRef },
   );

   return (
      <section
         ref={sectionRef}
         className="w-full py-7 md:py-20 px-4 sm:px-6"
         aria-label="Shared tours option"
      >
         <div className="max-w-6xl mx-auto">
            {/* Mobile & Desktop Grid Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
               {/* Image Column - Mobile first */}
               <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-96 order-first lg:order-first overflow-hidden rounded-lg">
                  <div ref={imageRef} className="relative w-full h-[120%]">
                     <Image
                        src="/assets/chimpi/chimps.webp"
                        alt="Group enjoying a shared tour"
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 55vw"
                        priority={false}
                     />
                  </div>
               </div>

               {/* Content Column */}
               <div className="flex flex-col gap-5 lg:gap-6">
                  {/* Header */}
                  <header className="flex flex-col gap-2">
                     <span className="text-xs md:text-sm font-semibold uppercase tracking-[0.28em] text-foreground/70">
                        {shared.eyebrow}
                     </span>
                     <h2 className="font-bold text-4xl md:text-5xl lg:text-6xl leading-tight">
                        {shared.title}
                     </h2>
                  </header>

                  {/* Divider */}
                  <div className="w-12 h-0.5 bg-border" />

                  {/* Benefits */}
                  <ul className="flex flex-col gap-3">
                     {shared.benefits.map((benefit, index) => (
                        <BenefitItem
                           key={benefit.label}
                           label={benefit.label}
                           color={BENEFIT_COLORS[index] ?? "bg-cenote"}
                        />
                     ))}
                  </ul>
               </div>
            </div>
         </div>
      </section>
   );
}
