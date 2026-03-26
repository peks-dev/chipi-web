"use client";

import { useEffect, useState, useRef } from "react";
import { createBrowserClient } from "@/lib/supabase/client";
import gsap from "gsap";

interface Destination {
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

function shuffleArray<T>(array: T[]): T[] {
   const shuffled = [...array];
   for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
   }
   return shuffled;
}

export default function CarruselDestinations() {
   const [destinations, setDestinations] = useState<Destination[]>([]);
   const [loading, setLoading] = useState(true);
   const containerRef = useRef<HTMLDivElement>(null);
   const trackRef = useRef<HTMLDivElement>(null);
   const position = useRef(0);
   const direction = useRef<"left" | "right">("left");
   const lastScrollY = useRef(0);
   const speed = 0.7;

   useEffect(() => {
      const fetchDestinations = async () => {
         const supabase = createBrowserClient();
         const { data, error } = await supabase
            .from("destinations")
            .select("id, nombre, tipo")
            .eq("activo", true)
            .order("nombre", { ascending: true });

         if (error) {
            console.error("Error fetching destinations:", error);
            return;
         }

         setDestinations(shuffleArray(data || []));
         setLoading(false);
      };

      fetchDestinations();
   }, []);

   useEffect(() => {
      if (loading || !trackRef.current || !containerRef.current) return;

      const track = trackRef.current;
      const contentWidth = track.scrollWidth / 2;
      lastScrollY.current = window.scrollY;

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

      gsap.ticker.add(update);

      // ✅ Fix 1: scroll handler simplificado — actualiza lastScrollY en CADA evento
      const handleScroll = () => {
         const currentScrollY = window.scrollY;
         if (currentScrollY > lastScrollY.current) {
            direction.current = "right"; // scroll abajo → izquierda a derecha
         } else if (currentScrollY < lastScrollY.current) {
            direction.current = "left"; // scroll arriba → derecha a izquierda
         }
         lastScrollY.current = currentScrollY;
      };

      // ✅ Fix 2: wheel como respaldo para trackpad/mouse wheel directo
      const handleWheel = (e: WheelEvent) => {
         direction.current = e.deltaY > 0 ? "right" : "left";
      };

      window.addEventListener("scroll", handleScroll, { passive: true });
      window.addEventListener("wheel", handleWheel, { passive: true });

      return () => {
         gsap.ticker.remove(update);
         window.removeEventListener("scroll", handleScroll);
         window.removeEventListener("wheel", handleWheel);
      };
   }, [loading]);

   if (loading) return null;

   const duplicatedDestinations = [...destinations, ...destinations];

   return (
      <div ref={containerRef} className="relative w-full overflow-hidden py-4">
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
                     className="mx-4 flex items-center"
                  >
                     {/* Círculo de color basado en el tipo */}
                     <span
                        className="w-2 h-2 rounded-full mr-2 shrink-0"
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
