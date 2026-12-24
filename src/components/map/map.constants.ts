import { createElement, type ElementType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
   Waves,
   Landmark,
   Castle,
   Leaf,
   TreePalm,
   House,
   Sparkles,
   Amphora,
} from "lucide-react";
import type { DestinationType } from "./map.types";
import type { Locale } from "@/i18n/config";

// ————————————————————————————————————————
// Colores — HEX para Leaflet divIcon (CSS vars no funcionan en inline styles de Leaflet)
// Deben estar sincronizados con globals.css
// ————————————————————————————————————————
export const TIPO_COLORS_LIGHT: Record<DestinationType, string> = {
   cenote: "#1bc4d4",
   playa: "#58b8e0",
   zona_arqueologica: "#c9a235",
   ciudad_colonial: "#d4562a",
   naturaleza: "#2a8a52",
   hacienda: "#c4607a",
   museo: "#5c6b8a",
   pueblo_magico: "#7a4a9a",
};

// Las CSS vars de globals.css sí funcionan en componentes React normales
export const TIPO_CSS_VAR: Record<DestinationType, string> = {
   cenote: "var(--cenote)",
   playa: "var(--playa)",
   zona_arqueologica: "var(--ruinas)",
   ciudad_colonial: "var(--colonial)",
   naturaleza: "var(--selva)",
   hacienda: "var(--hacienda)",
   museo: "var(--museo)",
   pueblo_magico: "var(--pueblo-magico)",
};

export function getTipoLabel(tipo: DestinationType, locale: Locale) {
   const labels: Record<DestinationType, { en: string; es: string }> = {
      cenote: { en: "Cenote", es: "Cenote" },
      playa: { en: "Beach", es: "Playa" },
      zona_arqueologica: { en: "Archaeological Site", es: "Zona Arqueológica" },
      ciudad_colonial: { en: "Colonial City", es: "Ciudad Colonial" },
      naturaleza: { en: "Nature", es: "Naturaleza" },
      hacienda: { en: "Hacienda", es: "Hacienda" },
      museo: { en: "Museum", es: "Museo" },
      pueblo_magico: { en: "Magical Town", es: "Pueblo Mágico" },
   };

   return labels[tipo][locale];
}

export const TIPO_ICONS: Record<DestinationType, ElementType> = {
   cenote: Waves,
   playa: TreePalm,
   zona_arqueologica: Landmark,
   ciudad_colonial: Castle,
   naturaleza: Leaf,
   hacienda: House,
   museo: Amphora,
   pueblo_magico: Sparkles,
};

let _svgMap: Record<DestinationType, string> | null = null;

export function getTipoIconSvg(tipo: DestinationType): string {
   if (!_svgMap) {
      _svgMap = Object.fromEntries(
         Object.entries(TIPO_ICONS).map(([key, Icon]) => [
            key,
            renderToStaticMarkup(createElement(Icon as ElementType, { size: 20, color: "white", strokeWidth: 2.5 })),
         ]),
      ) as Record<DestinationType, string>;
   }
   return _svgMap[tipo];
}

// ————————————————————————————————————————
// Configuración del mapa
// ————————————————————————————————————————
export const MAP_CENTER: [number, number] = [20.4, -89.5];
export const MAP_ZOOM_DESKTOP = 8;
export const MAP_ZOOM_MOBILE = 7;
// markercluster necesita un zoom máximo; la capa vectorial no define uno
export const MAP_ZOOM_MAX = 18;

// OpenFreeMap: gratuito, sin API key y con uso comercial permitido.
// La atribución es obligatoria y debe quedar visible en todos los mapas.
export const MAP_STYLE_URL_LIGHT =
   "https://tiles.openfreemap.org/styles/liberty";
export const MAP_STYLE_URL_DARK = "https://tiles.openfreemap.org/styles/dark";
export const MAP_ATTRIBUTION =
   '<a href="https://openfreemap.org">OpenFreeMap</a> &copy; <a href="https://www.openmaptiles.org/">OpenMapTiles</a> Data from <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';

export const ALL_TIPOS = Object.keys(TIPO_CSS_VAR) as DestinationType[];
