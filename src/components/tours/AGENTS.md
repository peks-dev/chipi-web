# AGENTS.md — Tours Domain

## Purpose
Catalog of minimalist tours in the Yucatan peninsula. Discovery, filters, search, and tour details.

## Specific Tech Stack
- Leaflet + React-Leaflet (location map within catalog)
- Modal for tour details

## Key Components
| Component | Responsibility |
|-----------|----------------|
| `ToursDiscovery.tsx` | Main discovery page |
| `TourCard.tsx` | Individual tour card |
| `TourDetailModal.tsx` | Full tour details modal |
| `ToursFilters.tsx` | Filters panel |
| `ToursSortBar.tsx` | Sort bar |
| `ToursHero.tsx` | Page hero section |
| `TourDestinationsMap.tsx` | Map with tour locations |
| `ToursPageSkeleton.tsx` | Skeleton loading state |

## Data
| File | Content |
|------|---------|
| `data.ts` | Hardcoded tours array (`TourDiscoveryItem[]`) |
| `types.ts` | Interfaces: `TourDiscoveryItem`, `TourDestination`, `TourClusterSummary`, `TourFilterOption` |
| `constants.ts` | `TOUR_DESTINATION_COLORS`, `TOUR_DESTINATION_LABELS` by `DestinationType` |
| `utils.ts` | Formatting and calculation utilities |

## Conventions
- **Destination types:** Use `DestinationType` from `@/components/map/map.types`
- **Destination colors:** Use `TOUR_DESTINATION_COLORS` or `TOUR_DESTINATION_LABELS` from `constants.ts`
- **Price:** Always in MXN (basePriceMxn)
