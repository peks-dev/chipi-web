# AGENTS.md — Map Domain

## Purpose
Interactive map of the Yucatan peninsula with destination markers. Leaflet with clustering for performance.

## Specific Tech Stack
- **React-Leaflet v5** — React integration for Leaflet
- **leaflet.markercluster** — Marker clustering for performance

## Key Components
| Component | Responsibility |
|-----------|----------------|
| `Mapleaflet.tsx` | Main map component |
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
TILE_URL_LIGHT: CartoDB Voyager
TILE_URL_DARK: CartoDB Dark
```

## Conventions
- **Icons:** Generated as SVG string via `getTipoIconSvg()` (Lucide icons)
- **Markers:** Use `leaflet.markercluster` to group nearby markers
- **Tiles:** CartoDB (free, no API key required)
