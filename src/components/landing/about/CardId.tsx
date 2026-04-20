"use client";

import { useRef, useState, useEffect, ReactNode } from "react";
import gsap from "gsap";
import { Globe, Utensils, Trophy, MapPin } from "lucide-react";
import Image from "next/image";
import { FacebookIcon, Pattern1, WhatsappIcon } from "@/components/layout/svgs";
import { useLocale } from "@/i18n/LocaleProvider";

// -- Types ------------------------------------------------------------------

interface BadgeProps {
   name: string;
   role: string;
   image: string;
   idNumber: string;
   about: string;
   languages: string[];
   email: string;
   phone: string;
   facebook: string;
}

// -- Data -------------------------------------------------------------------

const DEFAULT_PROPS: BadgeProps = {
   name: "Abraham",
   role: "Tour Guide",
   image: "/assets/chimpi/chimps-card.webp",
   idNumber: "CH-2026-001",
   about: "I live in Río Lagartos, Yucatán, exploring and falling in love with this region for years. My passion is showing you the best of these places in a calm and authentic way. I'm not an agency — I'm a person like you, wanting you to experience something unique.",
   languages: ["Esp", "Eng"],
   email: "cotizaciones@chipi-chipi.com",
   phone: "https://api.whatsapp.com/send?phone=5219994176764&token=eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6IjEyNSJ9.eyJleHAiOjE3NzY4MTE3NDgsInBob25lIjoiNTIxOTk5NDE3Njc2NCIsInRleHQiOiIiLCJjb250ZXh0IjoiQWZnYUVVSXp4YlM2YnNtX2Jkel9XcEthRVVmOHlXRU1hZTJ3OExuOVB6VnZYYWNCQnV3SjlTU29naGNhYjBsSl9EMHRId0JweHR2VG9TU09hcU96cHVlLUpkTXNvZkNSSDM1cUtSNGVwSk0xeE1TNUZvb0xLSjBBVmdTTzVFV1BLYzFUZzJ4UlZTY1F4c2wyOWciLCJzb3VyY2UiOiIiLCJhcHAiOiJmYWNlYm9vayJ9.q4GVXskFL50xJ6lmMCQvmDv7vnOg5s1cV0aRGKzvIPzauRlZzDawftFdcGfjnQl63HQ5tGNBgYh31JweHxGQ8Q",
   facebook: "https://www.facebook.com/people/Chipi-chipi-tours/61578098416395/",
};

// -- Component --------------------------------------------------------------

export default function BadgeCard(props: Partial<BadgeProps>) {
   const { dictionary } = useLocale();
   const {
      name,
      role,
      image,
      idNumber,
      about,
      languages,
      email,
      phone,
      facebook,
   } = {
      ...DEFAULT_PROPS,
      role: dictionary.landing.about.card.role,
      about: dictionary.landing.about.card.about,
      ...props,
   };

   const [activeFace, setActiveFace] = useState<"front" | "back">("front");
   const isAnimating = useRef(false);
   const floatRef = useRef<HTMLDivElement>(null);
   const cardRef = useRef<HTMLDivElement>(null);
   const shadowRef = useRef<HTMLDivElement>(null);

   useEffect(() => {
      if (!floatRef.current || !shadowRef.current) return;

      // ✅ Respeta la preferencia del sistema
      const prefersReduced = window.matchMedia(
         "(prefers-reduced-motion: reduce)",
      ).matches;

      if (prefersReduced) return;

      const floatTween = gsap.to(floatRef.current, {
         y: -16,
         duration: 3,
         repeat: -1,
         yoyo: true,
         ease: "sine.inOut",
      });

      const shadowTween = gsap.to(shadowRef.current, {
         scaleX: 0.8,
         opacity: 0.3,
         duration: 3,
         repeat: -1,
         yoyo: true,
         ease: "sine.inOut",
      });

      return () => {
         floatTween.kill();
         shadowTween.kill();
      };
   }, []);

   function flip() {
      if (isAnimating.current || !cardRef.current) return;
      isAnimating.current = true;

      const next = activeFace === "front" ? "back" : "front";

      gsap
         .timeline({
            onComplete: () => {
               isAnimating.current = false;
            },
         })
         .to(cardRef.current, {
            rotateY: 90,
            duration: 0.22,
            ease: "power2.in",
         })
         .call(() => {
            setActiveFace(next);
            gsap.set(cardRef.current, { rotateY: -90 });
         })
         .to(cardRef.current, {
            rotateY: 0,
            duration: 0.22,
            ease: "power2.out",
         });
   }

   return (
      <div className="flex flex-col items-center justify-center px-4 select-none ">
         {/* Float wrapper — will-change pre-promueve a capa GPU */}
         <div
            ref={floatRef}
            className="relative"
            style={{ willChange: "transform" }}
         >
            <div
               ref={cardRef}
               onClick={flip}
               className="w-90 sm:w-96 cursor-pointer rounded-3xl overflow-hidden border-2 border-border"
               style={{
                  height: "clamp(520px, 70vh, 580px)",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
                  willChange: "transform",
                  perspective: "1000px",
               }}
            >
               {activeFace === "front" ? (
                  <FrontFace
                     name={name}
                     role={role}
                     image={image}
                     idNumber={idNumber}
                     email={email}
                     phone={phone}
                     facebook={facebook}
                  />
               ) : (
                  <BackFace about={about} languages={languages} />
               )}
            </div>
         </div>

         {/* Shadow */}
         <div
            ref={shadowRef}
            className="mt-5 w-65 h-4 rounded-full bg-foreground/15 blur-md"
            style={{ willChange: "transform, opacity" }}
         />
      </div>
   );
}

// -- Front face -------------------------------------------------------------

interface FrontFaceProps {
   name: string;
   role: string;
   image: string;
   idNumber: string;
   email: string;
   phone: string;
   facebook: string;
}

function FrontFace({
   name,
   role,
   image,
   idNumber,
   email,
   phone,
   facebook,
}: FrontFaceProps) {
   const { dictionary } = useLocale();

   return (
      <div className="w-full h-full flex flex-col bg-background-top">
         {/* Top bar */}
         <div className="flex justify-between items-center px-6 py-3.5 border-b-2 shrink-0 border-border">
            <span className="text-[11px] font-bold uppercase tracking-[0.28em]">
               {role}
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded opacity-30">
               {idNumber}
            </span>
         </div>

         {/* Photo */}
         <div className="relative flex-1 overflow-hidden border-b-2 border-border">
            <Image
               src={image}
               alt={name}
               fill
               className="object-cover"
               sizes="(max-width: 640px) 320px, 384px"
            />
         </div>

         {/* Name */}
         <div className="px-6 pt-4 shrink-0">
            <h2 className="font-serif text-5xl font-bold tracking-tight leading-tight text-center">
               {name}
            </h2>
         </div>

         {/* Contact row */}
         <div className="relative z-2 bg-background-top mx-6 mt-4 mb-4 flex items-center justify-between rounded-2xl px-5 py-4 border-2 border-border shrink-0">
            <div className="flex flex-col gap-1">
               <span className="text-[10px] uppercase tracking-wider opacity-80">
                  {dictionary.landing.about.card.contact}
               </span>
               <span className="text-[15px] opacity-75">{email}</span>
            </div>
            <div className="flex gap-3 shrink-0 ">
               <ContactBtn
                  href={phone}
                  label={dictionary.landing.about.card.phone}
               >
                  <WhatsappIcon />
               </ContactBtn>
               <ContactBtn
                  href={facebook}
                  label={dictionary.landing.about.card.facebook}
               >
                  <FacebookIcon />
               </ContactBtn>
            </div>
         </div>

         <div className="w-full h-1/2 absolute bottom-0 left-0 z-1 opacity-10">
            <figure className="h-full w-full">
               <Pattern1 />
            </figure>
         </div>

         {/* Hint */}
         <div className="mt-auto p-2 text-center">
            <span className="text-[13px] uppercase tracking-[0.22em] opacity-70">
               {dictionary.landing.about.card.tapToFlip}
            </span>
         </div>
      </div>
   );
}

// -- Back face --------------------------------------------------------------

interface BackFaceProps {
   about: string;
   languages: string[];
}

function BackFace({ about, languages }: BackFaceProps) {
   const { dictionary } = useLocale();
   const traits = [
      { icon: <Globe size={14} />, label: languages.join(" · ") },
      {
         icon: <MapPin size={14} />,
         label: dictionary.landing.about.card.traits.origin,
      },
      {
         icon: <Trophy size={14} />,
         label: dictionary.landing.about.card.traits.sport,
      },
      {
         icon: <Utensils size={14} />,
         label: dictionary.landing.about.card.traits.food,
      },
   ];

   return (
      <div className="w-full h-full flex flex-col bg-background-top">
         {/* Top bar */}
         <div className="flex justify-center items-center px-6 py-3.5 border-b-2 shrink-0 border-border">
            <span className="text-[11px] font-bold uppercase tracking-[0.28em]">
               {dictionary.landing.about.card.aboutMe}
            </span>
         </div>

         {/* Bio */}
         <div className="flex-1 flex flex-col justify-center px-8 py-8">
            <div className="w-8 h-px mb-8 bg-foreground" />
            <p className="leading-[1.9] text-[16px] font-light italic opacity-90">
               {about}
            </p>
            <div className="w-8 h-px mt-8 self-end bg-foreground" />
         </div>

         {/* Traits */}
         <div className="px-6 pb-4 shrink-0">
            <div className="grid grid-cols-2 gap-x-4 gap-y-1">
               {traits.map(({ icon, label }, i) => (
                  <TraitRow key={i} icon={icon} label={label} />
               ))}
            </div>
         </div>

         {/* Hint */}
         <div className="mt-auto p-2 text-center">
            <span className="text-[13px] uppercase tracking-[0.22em] opacity-70">
               {dictionary.landing.about.card.tapToFlip}
            </span>
         </div>
      </div>
   );
}

// -- Primitives -------------------------------------------------------------

function TraitRow({ icon, label }: { icon: ReactNode; label: string }) {
   return (
      <div className="flex items-center gap-3.5">
         <div className="shrink-0 w-5 flex justify-center">{icon}</div>
         <span className="text-[13px] tracking-wide opacity-70">{label}</span>
      </div>
   );
}

function ContactBtn({
   href,
   label,
   children,
}: {
   href: string;
   label: string;
   children: ReactNode;
}) {
   return (
      <a
         href={href}
         aria-label={label}
         target="_blank"
         rel="noopener noreferrer"
         onClick={(e) => e.stopPropagation()}
         className="w-7 h-7 flex items-center justify-center transition-opacity hover:opacity-100 text-button"
      >
         {children}
      </a>
   );
}
