# chipi-web

Web platform for booking minimalist tours in the Yucatan peninsula.

## Preview

![Preview](./public/readme-cover.webp)

## Features

- **Tours Catalog** — Discover minimalist experiences across Yucatan
- **Interactive Map** — Explore destinations by type (cenotes, beaches, ruins, etc.)
- **Travel Designer** — Build your ideal tour with AI assistance

## Quick Start

```bash
npm install
npm run dev
```

## Environment Variables

Create a `.env.local` file in the project root:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Supabase MCP (generate PAT at: supabase.com/dashboard/account/tokens)
SUPABASE_ACCESS_TOKEN=your_access_token
SUPABASE_PROJECT_REF=your_project_ref

# OpenRouter
OPENROUTER_TITLE=your_title
OPENROUTER_MODEL=your_model
OPENROUTER_API_KEY=your_openrouter_api_key

# Email (Resend)
RESEND_API_KEY=your_resend_api_key
RESEND_FROM_EMAIL=your_from_email

# Umami Analytics
NEXT_PUBLIC_UMAMI_WEBSITE_ID=your_umami_website_id
# Optional: defaults to https://cloud.umami.is/script.js
NEXT_PUBLIC_UMAMI_SCRIPT_URL=https://cloud.umami.is/script.js
# Optional: defaults to enabled only in production when website id exists
NEXT_PUBLIC_UMAMI_ENABLED=true
# Optional: comma-separated domains where tracking may run
NEXT_PUBLIC_UMAMI_ALLOWED_DOMAINS=chipi-chipi.com,www.chipi-chipi.com
# Optional: set if your Umami endpoint differs from the script host
NEXT_PUBLIC_UMAMI_HOST_URL=https://cloud.umami.is
```

## Tech Stack

- **Framework:** Next.js 16 (React 19)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Maps:** Leaflet + React-Leaflet, OpenFreeMap basemap (via MapLibre GL, no API key)
- **AI:** OpenRouter + AI SDK + MCP
- **Database:** Supabase (PostgreSQL)
- **Email:** Resend

## Project Structure

```
src/
├── app/                  # Routes (page, tours/, map/, travel-designer/)
├── components/
│   ├── tours/           # Tours catalog
│   ├── map/             # Interactive map
│   ├── travel-designer/ # AI chat for trip design
│   ├── landing/          # Landing page
│   └── layout/          # Navbar, Logo, Button
├── lib/                  # Supabase client
├── hooks/                # Custom hooks
└── i18n/                 # Internationalization
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Lint code |

## License

See [LICENSE](./LICENSE) for details.

Copyright © 2026.
