"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export interface Destination {
   id: string;
   nombre: string;
   tipo: string;
}

const destinationTypeToCssVar: Record<string, string> = {
   cenote: "--cenote",
   ciudad_colonial: "--colonial",
   hacienda: "--hacienda",
   museo: "--museo",
   naturaleza: "--selva",
   playa: "--playa",
   pueblo_magico: "--pueblo-magico",
   zona_arqueologica: "--ruinas",
};

const normalizeDestinationType = (tipo: string): string => {
   return tipo
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
};

const getDestinationTypeColor = (tipo: string): string => {
   const normalizedType = normalizeDestinationType(tipo);
   const cssVar = destinationTypeToCssVar[normalizedType] ?? "--border";

   return `var(${cssVar})`;
};

const fallbackDestinations: Destination[] = [
   { id: "fallback-1", nombre: "Valladolid", tipo: "ciudad_colonial" },
   { id: "fallback-2", nombre: "Izamal", tipo: "pueblo_magico" },
   { id: "fallback-3", nombre: "Cenote Xlacah", tipo: "cenote" },
   { id: "fallback-4", nombre: "Uxmal", tipo: "zona_arqueologica" },
   { id: "fallback-5", nombre: "Las Coloradas", tipo: "playa" },
];

interface CarruselDestinationsClientProps {
   destinations: Destination[];
}

export default function CarruselDestinationsClient({
   destinations,
}: CarruselDestinationsClientProps) {
   const containerRef = useRef<HTMLDivElement>(null);
   const trackRef = useRef<HTMLDivElement>(null);
   const position = useRef(0);
   const direction = useRef<"left" | "right">("left");
   const lastScrollY = useRef(0);
   const speed = 0.7;

    const items = destinations.length > 0 ? destinations : fallbackDestinations;

    // Server already shuffled with date-based seed (seededShuffle).
    // Client just uses the array as received — no extra shuffle needed.
    const duplicatedDestinations = [...items, ...items];

   useEffect(() => {
      if (!trackRef.current || !containerRef.current) return;

      const reduceMotion = window.matchMedia(
         "(prefers-reduced-motion: reduce)",
      ).matches;
      const container = containerRef.current;
      const track = trackRef.current;
      const contentWidth = track.scrollWidth / 2;
      lastScrollY.current = window.scrollY;

      if (reduceMotion) {
         gsap.set(container, { opacity: 1, filter: "blur(0px)" });
      } else {
         gsap.set(container, { filter: "blur(10px)" });
         gsap.to(container, {
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.8,
            delay: 0.45,
            ease: "power3.out",
            clearProps: "filter",
         });
      }

      const update = () => {
         if (direction.current === "left") {
            position.current -= speed;
            if (position.current <= -contentWidth) {
               position.current += contentWidth;
            }
         } else {
            position.current += speed;
            if (position.current >= contentWidth) {
               position.current -= contentWidth;
            }
         }
         gsap.set(track, { x: position.current });
      };

      const handleScroll = () => {
         const currentScrollY = window.scrollY;
         if (currentScrollY > lastScrollY.current) {
            direction.current = "right";
         } else if (currentScrollY < lastScrollY.current) {
            direction.current = "left";
         }
         lastScrollY.current = currentScrollY;
      };

      const handleWheel = (e: WheelEvent) => {
         direction.current = e.deltaY > 0 ? "right" : "left";
      };

      gsap.ticker.add(update);
      window.addEventListener("scroll", handleScroll, { passive: true });
      window.addEventListener("wheel", handleWheel, { passive: true });

      return () => {
         gsap.ticker.remove(update);
         window.removeEventListener("scroll", handleScroll);
         window.removeEventListener("wheel", handleWheel);
      };
   }, [speed]);

   return (
      <div
         ref={containerRef}
         className="relative w-full overflow-hidden py-3 text-sm opacity-0 sm:py-4 sm:text-base"
      >
         <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-24"
            style={{
               background:
                  "linear-gradient(to right, var(--background) 0%, transparent 100%)",
            }}
         />
         <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-24"
            style={{
               background:
                  "linear-gradient(to left, var(--background) 0%, transparent 100%)",
            }}
         />
         <div ref={trackRef} className="flex whitespace-nowrap">
            {duplicatedDestinations.map((destination, index) => {
               const dotColor = getDestinationTypeColor(destination.tipo);
               return (
                  <span
                     key={`${destination.id}-${index}`}
                     className="mx-3 flex items-center sm:mx-4"
                  >
                     <span
                        className="mr-2 h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: dotColor }}
                     />
                     <span className="whitespace-nowrap">
                        {destination.nombre}
                     </span>
                  </span>
               );
            })}
         </div>
      </div>
   );
}
