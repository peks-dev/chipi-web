# AGENTS.md — Travel Designer Domain

## Propósito
Chat conversacional con AI para diseñar viajes personalizados. Integración con OpenRouter + Supabase MCP + Resend.

## Componentes Clave
| Componente | Responsabilidad |
|------------|-----------------|
| `index.tsx` | Entry point, layout del chat |
| `MessageList.tsx` | Historial de mensajes |
| `Composer.tsx` | Input del usuario (textarea auto-resize) |
| `ChatMessage.tsx` | Renderizado de mensaje individual |
| `WelcomeSection.tsx` | Sección inicial |
| `TravelDesignerBetaWarning.tsx` | Warning de beta |
| `TravelDesignerLoading.tsx` | Estado de carga |

## API Route
**Endpoint:** `src/app/api/chat/route.ts`

### Flujo
1. Usuario escribe via `Composer`
2. `POST /api/chat` recibe mensajes
3. AI SDK → OpenRouter (Gemini) con streaming
4. System prompt + OpenUI spec combinados
5. MCP tools disponibles: consultas a Supabase
6. Custom tool: `send_email` via Resend

### Tools Disponibles
| Tool | Fuente | Descripción |
|------|--------|-------------|
| `*` (Supabase MCP) | `@ai-sdk/mcp` | Queries a PostgreSQL via Supabase |
| `send_email` | Custom | Envío de emails via Resend API |

## Data
| Archivo | Contenido |
|---------|-----------|
| `system-prompt.txt` | Reglas de negocio (33KB), secciones 1-9, 11-13 |
| `destination-library.tsx` | Librería de componentes OpenUI |
| `destination-library-spec.ts` | Specs para generar prompts de componentes |
| `openui-variables.css` | Variables CSS para OpenUI |

## Convenciones
- **Mensajes:** `{ role: 'user' | 'assistant', content: string }`
- **Modificar AI:** Editar `system-prompt.txt` (reglas de negocio)
- **Agregar herramienta:** 
   1. Definir tool en `route.ts`
   2. Agregar al system prompt si es necesario
- **OpenUI Components:** Definidos en `destination-library.tsx`, spec en `destination-library-spec.ts`
