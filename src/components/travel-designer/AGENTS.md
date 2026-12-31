# AGENTS.md — Travel Designer Domain

## Purpose
Conversational AI chat for designing personalized trips. Integration with OpenRouter + Supabase + Resend.

## Key Components
| Component | Responsibility |
|-----------|----------------|
| `index.tsx` | Entry point, chat layout |
| `MessageList.tsx` | Message history |
| `Composer.tsx` | User input (auto-resize textarea) |
| `ChatMessage.tsx` | Individual message rendering |
| `WelcomeSection.tsx` | Initial section |
| `TravelDesignerBetaWarning.tsx` | Beta warning |
| `TravelDesignerLoading.tsx` | Loading state |

## API Route
**Endpoint:** `src/app/api/chat/route.ts`

### Flow
1. User writes via `Composer`
2. `POST /api/chat` receives messages
3. AI SDK → OpenRouter (Gemini) with streaming
4. System prompt + OpenUI spec combined
5. Catalog tools available: read-only Supabase queries with the publishable key
6. Custom tool: `send_email` via Resend

### Available Tools
| Tool | Source | Description |
|------|--------|-------------|
| `list_destinations` | `catalog-tools.ts` | All destinations and clusters, without prices |
| `list_reference_tours` | `catalog-tools.ts` | Reference tours and their stops |
| `send_email` | Custom | Email sending via Resend API |

## Data
| File | Content |
|------|---------|
| `system-prompt.txt` | Business rules (33KB), sections 1-9, 11-13 |
| `destination-library.tsx` | OpenUI components library |
| `destination-library-spec.ts` | Specs for generating component prompts |
| `openui-variables.css` | CSS variables for OpenUI |

## Conventions
- **Messages:** `{ role: 'user' | 'assistant', content: string }`
- **Modify AI:** Edit `system-prompt.txt` (business rules)
- **Add tool:**
   1. Define tool in `route.ts`
   2. Add to system prompt if needed
- **OpenUI Components:** Defined in `destination-library.tsx`, spec in `destination-library-spec.ts`
