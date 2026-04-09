"use client";

import dynamic from "next/dynamic";
import { useState, useMemo, useCallback, useEffect } from "react";
import type { Destination, DestinationType } from "./map.types";
import { MapFilters } from "./MapFilters";
import { DestinationPanel } from "./DestinationPanel/Index";
import { MapLoader } from "./MapLoader";
import { useLocale } from "@/i18n/LocaleProvider";

const MapLeaflet = dynamic(() => import("./Mapleaflet"), {
   ssr: false,
   loading: () => <MapLoader />,
});

interface MapWrapperProps {
   destinations: Destination[];
}

export function MapWrapper({ destinations }: MapWrapperProps) {
   const { dictionary } = useLocale();
   const [selectedDestinationId, setSelectedDestinationId] = useState<
      string | null
   >(null);

   const [mapReady, setMapReady] = useState(false);
   const [showFilters, setShowFilters] = useState(false);

   const handleMapReady = useCallback(() => {
      setMapReady(true);
   }, []);

   useEffect(() => {
      if (!mapReady) return;
      const timer = setTimeout(() => setShowFilters(true), 500);
      return () => clearTimeout(timer);
   }, [mapReady]);

   // Set vacío = sin filtros activos = se muestran TODOS
   // Set con valores = solo esos tipos (máx. 3)
   const [activeFilters, setActiveFilters] = useState<Set<DestinationType>>(
      new Set(),
   );

   const hasActiveFilters = activeFilters.size > 0;
   const atMaxFilters = activeFilters.size >= 3;

   const handleFilterToggle = useCallback((tipo: DestinationType) => {
      setActiveFilters((prev) => {
         const next = new Set(prev);
         if (next.has(tipo)) {
            next.delete(tipo);
         } else {
            // Bloquear si ya hay 3 activos
            if (next.size >= 3) return prev;
            next.add(tipo);
         }
         return next;
      });
   }, []);

   const handleClearFilters = useCallback(() => {
      setActiveFilters(new Set());
   }, []);

   // Sin filtros → todos; con filtros → solo los seleccionados
   const visibleDestinations = useMemo(() => {
      if (!hasActiveFilters) return destinations;
      return destinations.filter((d) => activeFilters.has(d.tipo));
   }, [destinations, activeFilters, hasActiveFilters]);

   const selectedDestination = useMemo(
      () =>
         destinations.find(
            (destination) => destination.id === selectedDestinationId,
         ) ?? null,
      [destinations, selectedDestinationId],
   );

   const countsByType = useMemo(() => {
      return destinations.reduce<Partial<Record<DestinationType, number>>>(
         (acc, d) => {
            acc[d.tipo] = (acc[d.tipo] ?? 0) + 1;
            return acc;
         },
         {},
      );
   }, [destinations]);

   const handleSelect = useCallback((destination: Destination) => {
      setSelectedDestinationId(destination.id);
   }, []);

   const handleDeselect = useCallback(() => {
      setSelectedDestinationId(null);
   }, []);

   return (
      <div className="relative w-full h-full">
         <DestinationPanel
            destination={selectedDestination}
            onClose={handleDeselect}
         />

         <div className="absolute inset-0">
            <MapLeaflet
               destinations={visibleDestinations}
               selectedId={selectedDestination?.id ?? null}
               onSelect={handleSelect}
               onDeselect={handleDeselect}
               onMapReady={handleMapReady}
            />
         </div>

         {/* Barra de filtros */}
         {showFilters && (
            <div className="absolute bottom-0 left-0 right-0 z-2 overflow-hidden bg-background border-t-2 border-border">
               <MapFilters
                  activeFilters={activeFilters}
                  onToggle={handleFilterToggle}
                  onClear={handleClearFilters}
                  counts={countsByType}
                  atMaxFilters={atMaxFilters}
                  hasActiveFilters={hasActiveFilters}
               />
            </div>
         )}

         {/* Contador — destinos visibles */}
         {showFilters && (
            <div
               className="absolute bottom-15 right-3 z-3 px-3 py-1 rounded-full text-xs font-medium shadow"
               style={{
                  background: "var(--background-top)",
                  color: "var(--foreground)",
                  border: "1px solid var(--border)",
                  opacity: selectedDestination ? 0 : 0.9,
                  transition: "opacity 0.2s",
               }}
            >
               {dictionary.mapPage.visibleDestinations.replace(
                  "{count}",
                  String(visibleDestinations.length),
               )}
            </div>
         )}
      </div>
   );
}
