# AGENTS.md — chipi-web

## Tech Stack
- **Next.js 16.5.3** — Framework React (SSR/SSG, App Router)
- **React 19.3.1** — UI library
- **TypeScript 6** — Typed language
- **Tailwind CSS v4** — Utility-first CSS
- **GSAP + @gsap/react** — Scroll animations and transitions
- **Leaflet + React-Leaflet** — Interactive maps
- **leaflet.markercluster** — Marker clustering for performance
- **MapLibre GL + maplibre-gl-leaflet** — Vector basemap inside Leaflet (OpenFreeMap, no API key)
- **OpenUI** — UI Ecosystem (Generative UI + React components)
  - **@openuidev/react-lang** — Generative UI language (streaming, AI component rendering)
  - **@openuidev/react-ui + @openuidev/react-headless** — UI components (chat, modals)
- **@supabase/supabase-js + @supabase/ssr** — DB Client (PostgreSQL)
- **ai (AI SDK)** — Chat streaming and tools
- **@openrouter/ai-sdk-provider** — AI Provider (Gemini models, etc.)
- **Resend** — Email sending
- **Zod 4.6.7** — Schema validation
- **Lucide React** — Icons
- **clsx** — Conditional CSS classes

## Setup Commands
- npm install
- npm run dev
- npm run build
- npm run start
- npm run lint

## Project Structure
```
src/
├── app/                  # Routes (page.tsx, tours/, map/, travel-designer/)
├── components/
│   ├── tours/           # Tours catalog
│   ├── map/             # Interactive map
│   ├── travel-designer/ # AI chat for trip design
│   ├── landing/         # Landing page (welcome, about, gallery...)
│   └── layout/          # Navbar, Logo, Button, theme
├── lib/
│   └── supabase/        # Supabase client
├── hooks/               # Custom hooks
└── i18n/                # Internationalization (i18n)
    ├── LocaleProvider.tsx  # Locale provider (wraps app)
    ├── config.ts           # Supported languages config
    ├── messages.ts         # Translation dictionaries (25KB)
    ├── db.ts                # Database utilities
    └── server.ts            # Server components helpers
```

### Dominios

| Domain | Description | AGENTS.md |
|--------|-------------|-----------|
| `src/components/tours/` | Tours catalog, discovery, filters, tour detail | `src/components/tours/AGENTS.md` |
| `src/components/map/` | Interactive Leaflet map with clusters | `src/components/map/AGENTS.md` |
| `src/components/travel-designer/` | AI chat for personalized trip design | `src/components/travel-designer/AGENTS.md` |

## Code Style
- **Components:** PascalCase (`TourCard.tsx`)
- **Hooks:** camelCase with `use` prefix (`useAuth.ts`)
- **Utils/Functions:** camelCase
- **TypeScript:** strict mode, avoid `any`, use `unknown` when applicable
- **Tailwind:** utility classes, atomic design

## UI/UX

### General Aesthetics
- **Essence:** Minimalist and warm, inspired by Yucatecan nature (cenotes, beaches, jungle, Mayan ruins)
- **Transmits:** Tranquility and organic exploration — "the slow rhythm of colonial cities"
- **Focus:** Timeless, non-intrusive interface focused on content without visual distractions
- **Tokens:** Defined in `src/app/globals.css` (CSS variables for colors, typography)
  - Light mode: Cream coffee (#f7ede0), espresso (#3a1e0c)
  - Dark mode: Automatic via `prefers-color-scheme` or `.dark`/`.light` class
- **Palette by destination:** Cenote (turquoise), Beach (Caribbean blue), Ruins (ochre), Colonial (terracotta), Jungle (green), Hacienda (pink), Museum (slate), Pueblo Mágico (violet)
- **Typography:** Outfit (sans/body), Cormorant Garamond (serif/titles)
- **Colors applied via:** Tailwind classes (eg: `bg-cenote`, `text-cenote`) generated from CSS vars

### Animations
- **Technology:** GSAP + @gsap/react with ScrollTrigger
- **Patterns:**
  - Smooth scroll-trigger (elements slide when entering viewport)
  - Fade-in/out with blur (filter:blur(8px) → 0px)
  - Stagger between elements (0.045-0.07s) for naturalness
  - Perspective and stacking on cards (emerge from below with scale)
  - Section pinning during scroll
  - reduceMotion for accessibility
- **Aesthetics:** Smooth and organic, never intrusive, accompanying content
- **Not used:** CSS @keyframes — all JS-directed for better control

## Git Workflow

### Branches
- `main` — Production (only merges from release)
- `development` — Feature integration
- `feat/<name>` — New features (from development)
- `fix/<name>` — Bug fixes (from development)
- `refactor/<name>` — Refactors (from development)

### Commits
- **Format:** `type(scope): description`

  ```
  feat(travel-designer): add streaming support for AI responses

  Implements Server-Sent Events for real-time AI response streaming.
  Updates API route to use OpenRouter's streaming endpoint.

  - Add streaming endpoint in chat route
  - Update Composer to handle streaming
  - Add error handling for stream interruptions
  ```

- **Types:** `feat`, `fix`, `refactor`, `docs`, `style`, `chore`
- **Valid scopes:** `ui` (navbar, buttons, inputs, global layout), `tours`, `map`, `travel-designer`, `landing`, `seo`

### Flow
1. Create branch from `development`: `git checkout development && git checkout -b feat/my-feature`
2. Work on branch with atomic commits
3. Push and create PR to `development`
4. Once validated, merge to `main`

### Rules
- npm run lint green before commit
- Small, focused diffs
- Atomic commits: one functionality per commit
- All commit messages written in English

## Boundaries
- ✅ **Always:** npm run lint before commit
- ⚠️ **Ask first:** new dependencies, DB schema changes
- 🚫 **Never:** hardcode secrets, edit `node_modules/`, commit `.env`
