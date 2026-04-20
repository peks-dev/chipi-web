# AGENTS.md — Map Domain

## Propósito
Mapa interactivo de la península de Yucatán con marcadores de destinos. Leaflet con clustering para performance.

## Tech Stack Específico
- **React-Leaflet v5** — Integración React para Leaflet
- **leaflet.markercluster** — Agrupación de marcadores para performance

## Componentes Clave
| Componente | Responsabilidad |
|------------|-----------------|
| `Mapleaflet.tsx` | Componente principal del mapa |
| `MapWrapper.tsx` | Wrapper con Provider y control de tema |
| `MapFilters.tsx` | Filtros por tipo de destino |
| `MapLoader.tsx` | Estado de carga |
| `DestinationPanel/` | Panel lateral con narrativa de destino |

## Data
| Archivo | Contenido |
|---------|-----------|
| `destinations.ts` | Array de destinos (`Destination[]`) |
| `map.types.ts` | Tipo `Destination` y `DestinationType` |
| `map.constants.ts` | Colores HEX, CSS vars, labels, iconos SVG, config del mapa |
| `map.css` | Estilos específicos del mapa |

## Configuración del Mapa
```typescript
MAP_CENTER: [20.4, -89.5]        // Centro de Yucatán
MAP_ZOOM_DESKTOP: 8
MAP_ZOOM_MOBILE: 7
TILE_URL_LIGHT: CartoDB Voyager
TILE_URL_DARK: CartoDB Dark
```

## Convenciones
- **Iconos:** Se generan como SVG string via `getTipoIconSvg()` (Lucide icons)
- **Markers:** Usar `leaflet.markercluster` para agrupar cuando hay muchos puntos cercanos
- **Tiles:** CartoDB (libres, sin API key requerida)
