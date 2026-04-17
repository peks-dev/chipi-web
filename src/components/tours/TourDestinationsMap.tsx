"use client";

import { useEffect, useMemo, useRef } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useTheme } from "@/components/layout/theme/ThemeProvider";
import type { TourDestination } from "./types";
import { Plus, Minus } from "lucide-react";

const TILE_URL_LIGHT =
   "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png";
const TILE_URL_DARK =
   "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png";
const TILE_ATTRIBUTION =
   '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>';

const DESTINATION_MARKER_COLORS: Record<TourDestination["type"], string> = {
   cenote: "#1bc4d4",
   playa: "#58b8e0",
   zona_arqueologica: "#c9a235",
   ciudad_colonial: "#d4562a",
   naturaleza: "#2a8a52",
   hacienda: "#c4607a",
   museo: "#5c6b8a",
   pueblo_magico: "#7a4a9a",
};

function createDestinationMarkerIcon(type: TourDestination["type"]) {
   const color = DESTINATION_MARKER_COLORS[type];

   return L.divIcon({
      html: `
         <div style="
            width: 18px;
            height: 18px;
            border-radius: 999px;
            background: ${color};
            border: 3px solid rgba(255,255,255,0.96);
            box-shadow: 0 4px 16px rgba(29, 23, 17, 0.28);
         "></div>
      `,
      className: "",
      iconSize: [18, 18],
      iconAnchor: [9, 9],
      popupAnchor: [0, -12],
   });
}

function FitTourMapToBounds({
   destinations,
   isVisible,
}: {
   destinations: TourDestination[];
   isVisible: boolean;
}) {
   const map = useMap();

   useEffect(() => {
      if (!isVisible) {
         return;
      }

      const points = destinations.flatMap((destination) => {
         if (destination.lat === null || destination.lng === null) {
            return [];
         }

         return [[destination.lat, destination.lng] as [number, number]];
      });

      if (points.length === 0) {
         return;
      }

      const timer = window.setTimeout(() => {
         map.invalidateSize();

         if (points.length === 1) {
            map.setView(points[0], 9);
            map.setMinZoom(8);
            map.setMaxZoom(14);
            return;
         }

         const bounds = L.latLngBounds(points);
         map.fitBounds(bounds, {
            padding: [32, 32],
            maxZoom: 9,
         });

         const fittedZoom = map.getZoom();
         map.setMinZoom(Math.max(fittedZoom - 1, 6));
         map.setMaxZoom(14);
      }, 120);

      return () => window.clearTimeout(timer);
   }, [destinations, isVisible, map]);

   return null;
}

function TourMapMarker({ destination }: { destination: TourDestination }) {
   const markerRef = useRef<L.Marker | null>(null);

   useEffect(() => {
      const timer = window.setTimeout(() => {
         markerRef.current?.openPopup();
      }, 140);

      return () => window.clearTimeout(timer);
   }, []);

   if (destination.lat === null || destination.lng === null) {
      return null;
   }

   return (
      <Marker
         ref={markerRef}
         position={[destination.lat, destination.lng]}
         icon={createDestinationMarkerIcon(destination.type)}
      >
         <Popup
            autoClose={false}
            closeButton={false}
            closeOnClick={false}
            className="tour-destination-popup"
            autoPan={false}
            keepInView={false}
            offset={[0, -10]}
         >
            <p className="text-xs font-semibold">{destination.name}</p>
         </Popup>
      </Marker>
   );
}

function ThemeAwareTileLayer() {
    const { theme } = useTheme();
    const tileUrl = theme === "dark" ? TILE_URL_DARK : TILE_URL_LIGHT;

    return <TileLayer url={tileUrl} attribution={TILE_ATTRIBUTION} />;
}

function ZoomControls() {
    const map = useMap();

    const handleZoomIn = () => {
        map.zoomIn();
    };

    const handleZoomOut = () => {
        map.zoomOut();
    };

    return (
        <div className="absolute right-3 top-3 z-[1000] hidden flex-col gap-1 md:flex">
            <button
                type="button"
                onClick={handleZoomIn}
                className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-background/90 text-foreground/72 backdrop-blur transition-colors hover:bg-surface hover:text-foreground"
                aria-label="Zoom in"
            >
                <Plus className="h-4 w-4" />
            </button>
            <button
                type="button"
                onClick={handleZoomOut}
                className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-background/90 text-foreground/72 backdrop-blur transition-colors hover:bg-surface hover:text-foreground"
                aria-label="Zoom out"
            >
                <Minus className="h-4 w-4" />
            </button>
        </div>
    );
}

export function TourDestinationsMap({
   destinations,
   isVisible,
}: {
   destinations: TourDestination[];
   isVisible: boolean;
}) {
   const mappableDestinations = useMemo(
      () =>
         destinations.filter(
            (destination) =>
               destination.lat !== null && destination.lng !== null,
         ),
      [destinations],
   );

   if (mappableDestinations.length === 0) {
      return null;
   }

   const fallbackCenter = [
      mappableDestinations[0].lat ?? 20.967,
      mappableDestinations[0].lng ?? -89.623,
   ] as [number, number];

   return (
      <div className="overflow-hidden rounded-[1.4rem] border border-border bg-surface">
         <style jsx global>{`
            .tour-destination-popup .leaflet-popup-content-wrapper {
               background: var(--surface);
               color: var(--foreground);
               border: 1px solid var(--border);
               border-radius: 0.95rem;
               box-shadow: 0 12px 32px rgba(29, 23, 17, 0.18);
            }

            .tour-destination-popup .leaflet-popup-content {
               margin: 0;
               padding: 0.55rem 0.75rem;
            }

            .tour-destination-popup .leaflet-popup-tip {
               background: var(--surface);
               border: 1px solid var(--border);
            }
         `}</style>
         <div className="h-64 w-full md:h-72">
            <MapContainer
               center={fallbackCenter}
               zoom={8}
               className="h-full w-full"
               zoomControl={false}
               attributionControl={false}
               dragging
               touchZoom
               doubleClickZoom={false}
               boxZoom={false}
               keyboard={false}
               scrollWheelZoom={false}
            >
               <ThemeAwareTileLayer />
               <ZoomControls />
               <FitTourMapToBounds
                  destinations={mappableDestinations}
                  isVisible={isVisible}
               />
               {mappableDestinations.map((destination) => (
                  <TourMapMarker
                     key={destination.id}
                     destination={destination}
                  />
               ))}
            </MapContainer>
         </div>
      </div>
   );
}
