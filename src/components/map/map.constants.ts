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

export const TIPO_LABELS: Record<DestinationType, string> = {
   cenote: "Cenote",
   playa: "Playa",
   zona_arqueologica: "Zona Arqueológica",
   ciudad_colonial: "Ciudad Colonial",
   naturaleza: "Naturaleza",
   hacienda: "Hacienda",
   museo: "Museo",
   pueblo_magico: "Pueblo Mágico",
};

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

export const TILE_URL_LIGHT =
   "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png";
export const TILE_URL_DARK =
   "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png";
/** @deprecated Usar TILE_URL_LIGHT o TILE_URL_DARK según el tema */
export const TILE_URL = TILE_URL_LIGHT;
export const TILE_ATTRIBUTION =
   '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>';

export const ALL_TIPOS = Object.keys(TIPO_LABELS) as DestinationType[];
