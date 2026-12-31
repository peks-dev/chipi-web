# AGENTS.md — Map Domain

## Purpose
Interactive map of the Yucatan peninsula with destination markers. Leaflet with clustering for performance.

## Specific Tech Stack
- **React-Leaflet v5** — React integration for Leaflet
- **leaflet.markercluster 2** — Marker clustering for performance. Import `MarkerClusterGroup` from the package (`L.markerClusterGroup` no longer exists); its types come from `@types/leaflet.markercluster` while Leaflet stays on 1.9
- **MapLibre GL 6 + @maplibre/maplibre-gl-leaflet** — Renders the vector basemap as a Leaflet layer (needs WebGL). `ThemeBasemap` must call `setWorkerUrl()` or the basemap never draws

## Key Components
| Component | Responsibility |
|-----------|----------------|
| `Mapleaflet.tsx` | Main map component |
| `ThemeBasemap.tsx` | Light/dark basemap + attribution, shared with `tours/TourDestinationsMap.tsx` |
| `MapWrapper.tsx` | Wrapper with Provider and theme control |
| `MapFilters.tsx` | Filters by destination type |
| `MapLoader.tsx` | Loading state |
| `DestinationPanel/` | Side panel with destination narrative |

## Data
| File | Content |
|------|---------|
| `destinations.ts` | Destinations array (`Destination[]`) |
| `map.types.ts` | `Destination` and `DestinationType` types |
| `map.constants.ts` | HEX colors, CSS vars, labels, SVG icons, map config |
| `map.css` | Map-specific styles |

## Map Configuration
```typescript
MAP_CENTER: [20.4, -89.5]        // Center of Yucatan
MAP_ZOOM_DESKTOP: 8
MAP_ZOOM_MOBILE: 7
MAP_ZOOM_MAX: 18                 // Required by markercluster
MAP_STYLE_URL_LIGHT: OpenFreeMap Liberty
MAP_STYLE_URL_DARK: OpenFreeMap Dark
```

## Conventions
- **Icons:** Generated as SVG string via `getTipoIconSvg()` (Lucide icons)
- **Markers:** Use `leaflet.markercluster` to group nearby markers
- **Basemap:** OpenFreeMap (free, no API key, commercial use allowed, no SLA). Always render it through `ThemeBasemap`; do not hardcode style URLs elsewhere
- **Attribution:** Required by OpenMapTiles and OpenStreetMap. Keep it visible on every map
- **Do not use CARTO raster tiles without a key:** since 2026-09-25 they only return an "API KEY REQUIRED" image
