"use client";

import clsx from "clsx";
import type { Destination } from "../map.types";
import { useSwipeToClose } from "./UseSwipetoClose";
import { DragHandle } from "./DragHandle";
import { PanelContent } from "./PanelContent";

interface DestinationPanelProps {
   destination: Destination | null;
   onClose: () => void;
}

export function DestinationPanel({
   destination,
   onClose,
}: DestinationPanelProps) {
   const isOpen = destination !== null;
   const { panelRef, onTouchStart, onTouchMove, onTouchEnd } =
      useSwipeToClose(onClose);

   return (
      <>
         {/* Overlay — solo mobile, tap para cerrar */}
         <div
            onClick={onClose}
            className={clsx(
               "fixed inset-0 bg-black/40 md:hidden transition-opacity duration-300 z-60",
               isOpen
                  ? "opacity-100 pointer-events-auto"
                  : "opacity-0 pointer-events-none",
            )}
            aria-hidden="true"
         />

         {/* Panel */}
         <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={destination?.nombre ?? "Destino"}
            className={clsx(
               "fixed z-70 overflow-hidden flex flex-col",
               "transition-transform duration-300 ease-out",
               "bg-background-top border border-border",
               // Mobile: sheet desde abajo, ancho completo
               "bottom-0 left-0 right-0 max-h-[85dvh] rounded-t-2xl",
               // Desktop: card pegada al borde derecho, entre navbar y filtros
               "md:left-auto md:right-0 md:bottom-13 md:top-20",
               "md:w-105 md:max-h-none md:rounded-l-2xl md:shadow-2xl",
               // Transforms: mobile baja / desktop sale por la derecha
               isOpen
                  ? "translate-y-0 md:translate-x-0"
                  : "translate-y-full md:translate-y-0 md:translate-x-full",
            )}
         >
            {destination && (
               <>
                  <DragHandle
                     onTouchStart={onTouchStart}
                     onTouchMove={onTouchMove}
                     onTouchEnd={onTouchEnd}
                  />
                  <div className="overflow-y-auto flex-1 scrollbar-hidden">
                     <PanelContent destination={destination} />
                  </div>
               </>
            )}
         </div>
      </>
   );
}
