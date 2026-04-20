# AGENTS.md — Tours Domain

## Propósito
Catálogo de tours minimalistas en la península de Yucatán. Discovery, filtros, búsqueda y detalle de tours.

## Tech Stack Específico
- Leaflet + React-Leaflet (mapa de ubicaciones dentro del catálogo)
- Modal para detalle de tour

## Componentes Clave
| Componente | Responsabilidad |
|------------|-----------------|
| `ToursDiscovery.tsx` | Página principal de discovery |
| `TourCard.tsx` | Card individual de tour |
| `TourDetailModal.tsx` | Modal con detalle completo |
| `ToursFilters.tsx` | Panel de filtros |
| `ToursSortBar.tsx` | Barra de ordenamiento |
| `ToursHero.tsx` | Hero section de la página |
| `TourDestinationsMap.tsx` | Mapa con ubicaciones de tours |
| `ToursPageSkeleton.tsx` | Skeleton loading state |

## Data
| Archivo | Contenido |
|---------|-----------|
| `data.ts` | Array de tours hardcodeados (`TourDiscoveryItem[]`) |
| `types.ts` | Interfaces: `TourDiscoveryItem`, `TourDestination`, `TourClusterSummary`, `TourFilterOption` |
| `constants.ts` | `TOUR_DESTINATION_COLORS`, `TOUR_DESTINATION_LABELS` por `DestinationType` |
| `utils.ts` | Utilidades para formateo y cálculos |

## Convenciones
- **Tipos de destino:** Usar `DestinationType` de `@/components/map/map.types`
- **Colores destino:** Usar `TOUR_DESTINATION_COLORS` o `TOUR_DESTINATION_LABELS` de `constants.ts`
- **Precio:** Siempre en MXN (basePriceMxn)
