"use client";

import { MapPin } from "lucide-react";

export function MapLoader() {
   return (
      <div className="w-full h-full flex items-center justify-center bg-background select-none pointer-events-none">
         <div className="flex flex-col items-center gap-4">
            {/* Icono con pulse suave */}
            <div className="map-loader-icon text-foreground opacity-40">
               <MapPin size={36} strokeWidth={1.5} />
            </div>

            {/* Texto */}
            <p className="text-sm font-serif text-foreground opacity-30">
               Cargando mapa
            </p>

            {/* 3 dots animados con stagger */}
            <div className="flex gap-1.5">
               <span className="map-loader-dot w-1.5 h-1.5 rounded-full bg-foreground opacity-20" style={{ animationDelay: "0s" }} />
               <span className="map-loader-dot w-1.5 h-1.5 rounded-full bg-foreground opacity-20" style={{ animationDelay: "0.15s" }} />
               <span className="map-loader-dot w-1.5 h-1.5 rounded-full bg-foreground opacity-20" style={{ animationDelay: "0.3s" }} />
            </div>
         </div>
      </div>
   );
}
