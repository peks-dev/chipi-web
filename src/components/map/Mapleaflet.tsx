"use client";

import { useEffect, useRef } from "react";
import { MapContainer, useMap, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet.markercluster";
import "leaflet.markercluster/dist/MarkerCluster.css";

import { useTheme } from "@/components/layout/theme/ThemeProvider";
import type { Destination, DestinationType } from "./map.types";
import {
   MAP_CENTER,
   MAP_ZOOM_DESKTOP,
   MAP_ZOOM_MOBILE,
   TILE_URL_LIGHT,
   TILE_URL_DARK,
   TILE_ATTRIBUTION,
   TIPO_COLORS_LIGHT,
   getTipoIconSvg,
} from "./map.constants";

// ─────────────────────────────────────────
// Icono de marcador individual
// ─────────────────────────────────────────

function createMarkerIcon(tipo: DestinationType, isSelected: boolean) {
   const color = TIPO_COLORS_LIGHT[tipo];
   const svgIcon = getTipoIconSvg(tipo);
   const size = isSelected ? 42 : 32;

   return L.divIcon({
      html: `
        <div style="
          width: ${size}px;
          height: ${size}px;
          background: ${color};
          border-radius: 50%;
          border: 3px solid rgba(255,255,255,0.9);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
          ${isSelected ? `box-shadow: 0 0 0 4px ${color}44, 0 4px 16px ${color}aa;` : `box-shadow: 0 2px 8px ${color}66, 0 1px 3px rgba(0,0,0,0.2);`}
        ">
          ${svgIcon}
        </div>
      `,
      className: "",
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2],
      popupAnchor: [0, -(size / 2)],
   });
}

// ─────────────────────────────────────────
// Icono de cluster — colores vía CSS custom properties
// var() funciona en inline styles porque Leaflet crea el
// elemento en el DOM donde :root ya tiene las vars definidas
// ─────────────────────────────────────────

function createClusterIcon(cluster: L.MarkerCluster) {
   const count = cluster.getChildCount();
   // Tamaño crece levemente según cantidad de destinos agrupados
   const size = count < 5 ? 38 : count < 15 ? 44 : 50;
   const fontSize = size > 42 ? 15 : 13;

   return L.divIcon({
      html: `
        <div style="
          width: ${size}px;
          height: ${size}px;
          background: var(--foreground);
          border-radius: 50%;
          border: 3px solid rgba(255,255,255,0.88);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--background-top);
          font-size: ${fontSize}px;
          font-weight: 700;
          font-family: system-ui, sans-serif;
          letter-spacing: -0.5px;
          cursor: pointer;
        ">
          ${count}
        </div>
      `,
      className: "",
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2],
   });
}

// ─────────────────────────────────────────
// Capa de marcadores con clustering
// ─────────────────────────────────────────

interface MarkersLayerProps {
   destinations: Destination[];
   selectedId: string | null;
   onSelect: (destination: Destination) => void;
}

function MarkersLayer({
   destinations,
   selectedId,
   onSelect,
}: MarkersLayerProps) {
   const map = useMap();
   // Refs compartidas entre los dos efectos
   const clusterRef = useRef<L.MarkerClusterGroup | null>(null);
   const markersRef = useRef<Map<string, L.Marker>>(new Map());
   const prevSelectedIdRef = useRef<string | null>(null);

   // Efecto A: reconstruir cluster SOLO cuando cambian los destinos
   useEffect(() => {
      // Limpiar cluster y markers anteriores
      const markers = markersRef.current;
      markers.clear();
      if (clusterRef.current) {
         clusterRef.current.remove();
         clusterRef.current = null;
      }

      const clusterGroup = L.markerClusterGroup({
         iconCreateFunction: createClusterIcon,
         showCoverageOnHover: false,
         zoomToBoundsOnClick: true,
         spiderfyOnMaxZoom: true,
         maxClusterRadius: 60,
         animate: true,
         animateAddingMarkers: false,
      });

      destinations.forEach((dest) => {
         const isSelected = dest.id === selectedId;
         const icon = createMarkerIcon(dest.tipo, isSelected);

         const marker = L.marker([dest.lat, dest.lng], { icon }).on(
            "click",
            (e) => {
               L.DomEvent.stopPropagation(e);
               onSelect(dest);
            },
         );

         clusterGroup.addLayer(marker);
         markers.set(dest.id, marker);
      });

      clusterGroup.addTo(map);
      clusterRef.current = clusterGroup;
      prevSelectedIdRef.current = selectedId;

      return () => {
         clusterGroup.remove();
         if (clusterRef.current === clusterGroup) {
            clusterRef.current = null;
         }
         markers.clear();
      };
   }, [destinations, onSelect, map, selectedId]);

   // Efecto B: actualizar iconos SOLO cuando cambia selectedId
   useEffect(() => {
      if (prevSelectedIdRef.current === selectedId) {
         return;
      }

      // Deseleccionar marker anterior
      if (prevSelectedIdRef.current) {
         const prevMarker = markersRef.current.get(prevSelectedIdRef.current);
         if (prevMarker) {
            // Buscar el destino para saber el tipo
            const prevDest = destinations.find((d) => d.id === prevSelectedIdRef.current);
            if (prevDest) {
               prevMarker.setIcon(createMarkerIcon(prevDest.tipo, false));
            }
         }
      }

      // Seleccionar nuevo marker
      if (selectedId) {
         const newMarker = markersRef.current.get(selectedId);
         if (newMarker) {
            const newDest = destinations.find((d) => d.id === selectedId);
            if (newDest) {
               newMarker.setIcon(createMarkerIcon(newDest.tipo, true));
            }
         }
      }

      prevSelectedIdRef.current = selectedId;
   }, [selectedId, destinations]);

   return null;
}

// ─────────────────────────────────────────
// Tiles reactivos al tema claro/oscuro
// Leaflet no soporta CSS vars en URLs → swap manual
// ─────────────────────────────────────────

function ThemeTileLayer() {
   const map = useMap();
   const { theme } = useTheme();
   const tileLayerRef = useRef<L.TileLayer | null>(null);

   useEffect(() => {
      // Remover tile layer anterior
      if (tileLayerRef.current) {
         tileLayerRef.current.remove();
         tileLayerRef.current = null;
      }

      // Crear nuevo tile layer según el tema
      const url = theme === "dark" ? TILE_URL_DARK : TILE_URL_LIGHT;
      const layer = L.tileLayer(url, { attribution: TILE_ATTRIBUTION });
      layer.addTo(map);
      tileLayerRef.current = layer;

      return () => {
         if (tileLayerRef.current) {
            tileLayerRef.current.remove();
            tileLayerRef.current = null;
         }
      };
   }, [map, theme]);

   return null;
}

// ─────────────────────────────────────────
// Zoom responsivo
// ─────────────────────────────────────────

function ResponsiveZoom() {
   const map = useMap();
   useEffect(() => {
      const isMobile = window.innerWidth < 768;
      map.setZoom(isMobile ? MAP_ZOOM_MOBILE : MAP_ZOOM_DESKTOP);
   }, [map]);
   return null;
}

// ─────────────────────────────────────────
// Click en mapa base → cerrar panel
// ─────────────────────────────────────────

function MapClickClose({ onDeselect }: { onDeselect: () => void }) {
   useMapEvents({ click: onDeselect });
   return null;
}

// ─────────────────────────────────────────
// Notificar cuando el mapa esté listo
// ─────────────────────────────────────────

function MapReady({ onMapReady }: { onMapReady?: () => void }) {
   const map = useMap();
   useEffect(() => {
      if (!onMapReady) return;
      map.whenReady(() => {
         onMapReady();
      });
   }, [map, onMapReady]);
   return null;
}

// ─────────────────────────────────────────
// Componente principal
// ─────────────────────────────────────────

interface MapLeafletProps {
   destinations: Destination[];
   selectedId: string | null;
   onSelect: (destination: Destination) => void;
   onDeselect: () => void;
   onMapReady?: () => void;
}

export default function MapLeaflet({
   destinations,
   selectedId,
   onSelect,
   onDeselect,
   onMapReady,
}: MapLeafletProps) {
   return (
      <MapContainer
         center={MAP_CENTER}
         zoom={MAP_ZOOM_DESKTOP}
         className="w-full h-full z-0"
         zoomControl={false}
         attributionControl={true}
      >
         <ThemeTileLayer />
         <ResponsiveZoom />
         <MarkersLayer
            destinations={destinations}
            selectedId={selectedId}
            onSelect={onSelect}
         />
         <MapClickClose onDeselect={onDeselect} />
         <MapReady onMapReady={onMapReady} />
      </MapContainer>
   );
}
