"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, X } from "lucide-react";
import { Button } from "@/components/layout/Button";

const STORAGE_KEY = "travel-designer-beta-warning-dismissed";

interface TravelDesignerBetaWarningProps {
   dictionary: {
      title: string;
      message: string;
      understand: string;
      subtitle: string;
   };
}

export function TravelDesignerBetaWarning({
   dictionary,
}: TravelDesignerBetaWarningProps) {
   const [isVisible, setIsVisible] = useState(false);

   useEffect(() => {
      const frame = requestAnimationFrame(() => {
         const wasDismissed = localStorage.getItem(STORAGE_KEY) === "true";
         setIsVisible(!wasDismissed);
      });

      return () => cancelAnimationFrame(frame);
   }, []);

   const handleDismiss = () => {
      localStorage.setItem(STORAGE_KEY, "true");
      setIsVisible(false);
   };

   if (!isVisible) {
      return null;
   }

   return (
      <div
         className={[
            "fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6",
            "bg-black/55 backdrop-blur-sm transition-opacity duration-300",
            isVisible ? "opacity-100" : "opacity-0 pointer-events-none",
         ].join(" ")}
         aria-modal="true"
         role="alertdialog"
         aria-labelledby="beta-warning-title"
      >
         <div
            className={[
               "relative w-full max-w-md overflow-hidden rounded-[2rem] bg-background",
               "shadow-[0_30px_80px_rgba(58,30,12,0.24)]",
               "transition-all duration-300",
               isVisible ? "scale-100 opacity-100" : "scale-95 opacity-0",
            ].join(" ")}
            onClick={(e) => e.stopPropagation()}
         >
            {/* Header con icono y botón cerrar */}
            <div className="relative px-6 pt-10 sm:pt-12">
               {/* Botón cerrar */}
               <button
                  type="button"
                  onClick={handleDismiss}
                  className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-border bg-surface/60 text-foreground/55 backdrop-blur transition-colors hover:bg-surface hover:text-foreground"
                  aria-label={dictionary.understand}
               >
                  <X className="h-4 w-4" />
               </button>

               {/* Icono */}
               <div className="flex justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-500/12">
                     <AlertTriangle className="h-8 w-8 text-amber-500" strokeWidth={1.75} />
                  </div>
               </div>
            </div>

            {/* Títulos */}
            <div className="px-8 pt-5 text-center">
               <h2
                  id="beta-warning-title"
                  className="text-2xl font-semibold leading-tight tracking-tight"
               >
                  {dictionary.title}
               </h2>
               <p className="mt-2 text-sm text-foreground/55">
                  {dictionary.subtitle}
               </p>
            </div>

            {/* Contenido */}
            <div className="px-6 pb-6 pt-5 sm:px-8 sm:pb-8 sm:pt-6">
               <div className="rounded-2xl bg-surface px-5 py-4">
                  <p className="text-sm leading-relaxed text-foreground/72">
                     {dictionary.message}
                  </p>
               </div>

               {/* Botón de acción */}
               <div className="mt-5">
                  <Button
                     onClick={handleDismiss}
                     className="w-full rounded-xl"
                     size="lg"
                  >
                     {dictionary.understand}
                  </Button>
               </div>
            </div>
         </div>
      </div>
   );
}
