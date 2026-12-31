"use client";

import { useEffect } from "react";
import { AttributionControl, useMap } from "react-leaflet";
import { maplibreGL } from "@maplibre/maplibre-gl-leaflet";
import { setWorkerUrl } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

import { useTheme } from "@/components/layout/theme/ThemeProvider";
import {
   MAP_ATTRIBUTION,
   MAP_STYLE_URL_DARK,
   MAP_STYLE_URL_LIGHT,
} from "./map.constants";

// MapLibre 6 separa el worker del bundle: sin su URL el mapa base no se dibuja
setWorkerUrl(
   new URL("maplibre-gl/dist/maplibre-gl-worker.mjs", import.meta.url).href,
);

let _webGLSupported: boolean | null = null;

function isWebGLSupported() {
   if (_webGLSupported === null) {
      const canvas = document.createElement("canvas");
      _webGLSupported = Boolean(
         canvas.getContext("webgl2") ?? canvas.getContext("webgl"),
      );
   }
   return _webGLSupported;
}

/**
 * Mapa base vectorial (OpenFreeMap) que sigue el tema claro/oscuro.
 * Debe renderizarse dentro de un <MapContainer>.
 */
export function ThemeBasemap() {
   const map = useMap();
   const { theme } = useTheme();

   useEffect(() => {
      // Sin WebGL, MapLibre lanza un error: se dejan solo los marcadores
      if (!isWebGLSupported()) return;

      const layer = maplibreGL({
         style: theme === "dark" ? MAP_STYLE_URL_DARK : MAP_STYLE_URL_LIGHT,
         attributionControl: { customAttribution: MAP_ATTRIBUTION },
      });
      layer.addTo(map);

      return () => {
         layer.remove();
      };
   }, [map, theme]);

   // La licencia de los datos exige que la atribución sea visible, así que
   // va junto al mapa base (el <MapContainer> la lleva desactivada)
   return <AttributionControl position="bottomright" prefix={false} />;
}
