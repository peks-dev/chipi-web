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
| `TourDetailModal.tsx` | Full tour details modal (modality panel + live total footer) |
| `TourPriceCalculator.tsx` | Group-size price calculator for private modality (controlled component) |
| `ToursFilters.tsx` | Filters panel |
| `ToursSortBar.tsx` | Sort bar |
| `ToursHero.tsx` | Page hero section |
| `TourDestinationsMap.tsx` | Map with tour locations |
| `ToursPageSkeleton.tsx` | Skeleton loading state |

## Data
| File | Content |
|------|---------|
| `data.ts` | Server-side fetch from Supabase (`tours`, `tour_destinations`, `clusters`, `destinations_map`) mapped to `TourDiscoveryItem[]` |
| `types.ts` | Interfaces: `TourDiscoveryItem`, `TourDestination`, `TourClusterSummary`, `TourFilterOption`, `TourPricingType` |
| `constants.ts` | `TOUR_DESTINATION_COLORS`, `TOUR_DESTINATION_LABELS` by `DestinationType` |
| `utils.ts` | Formatting and pricing utilities (`formatPrice`, `convertFromUsd`, `getMinPriceUsd`, `getUsdTierPrice`, `getPrivateTotalUsd`) |

## Pricing Model (USD base)
**All DB prices are stored in USD.** DB column `tipo` drives the modality (`pricingType` in the frontend):
- `compartido` — shared tour, `costo_base_usd` is the per-person price.
- `privado` — private tour, `precios_grupo_usd` (jsonb keys `"1"…"9","10+"`) is the per-person price by group size; optional `precio_nino_usd` flat child price.
- `ambos` — both modalities on one row: `costo_base_usd` shared price + private tiers. Shared includes/excludes come from `incluye_compartido(_en)` / `no_incluye_compartido(_en)`; the base `incluye`/`no_incluye` apply to the private modality.
- `NULL` — legacy single-price tour (`costo_base_usd` only).

Display currency:
- Conversion rates live in the frontend: `EXCHANGE_RATES` in `constants.ts` (`{ USD: 1, MXN: 18 }`); adding a currency = one line there plus the `DisplayCurrency` union in `types.ts`.
- The displayed currency follows the active locale (`es`→MXN, `en`→USD); a `[MXN|USD]` toggle in `ToursSortBar` overrides it until the language changes (state in `ToursDiscovery`, no persistence).
- All amounts render via `formatPrice(amountUsd, currency, locale)` in `utils.ts` (converts then formats: `$1,494 MXN` / `$83 USD`).

UI rules (validated by user testing):
- Cards show a single minimum entry price ("from"): min of `basePriceUsd` and the lowest group tier (`getMinPriceUsd`).
- The detail modal wraps everything modality-dependent (tabs/chip, price or calculator, includes/excludes) in one bordered panel; `ambos` gets tabs, single modality gets a static chip.
- The sticky footer shows a live total for private (adults × tier + children × child price) and the per-person price otherwise.
- Sorting and budget filtering compare in USD via `getMinPriceUsd`.

## Conventions
- **Destination types:** Use `DestinationType` from `@/components/map/map.types`
- **Destination colors:** Use `TOUR_DESTINATION_COLORS` or `TOUR_DESTINATION_LABELS` from `constants.ts`
- **Price display:** Always via `formatPrice(amountUsd, currency, locale)` — never hardcode a currency
