// ✅ Server-compatible: solo usa @openuidev/lang-core (sin React)
// route.ts puede importar este archivo sin errores de contexto
import { defineComponent, createLibrary } from "@openuidev/lang-core";
import { z } from "zod";

// ─── DestinationCard ──────────────────────────────────────────────────────────

const DestinationCard = defineComponent({
   name: "DestinationCard",
   description:
      "Card for a single destination option with image, narrative, differentiator and a select button. Wrap inside DestinationPicker — never render standalone.",
   props: z.object({
      nombre: z.string().describe("Destination name, e.g. Campeche"),
      tipo: z
         .string()
         .describe(
            "Destination type label, e.g. Pueblo Mágico, Ciudad Colonial, Zona Arqueológica"
         ),
      region: z
         .string()
         .describe("Geographic cluster or region, e.g. Península de Yucatán"),
      narrativa: z
         .string()
         .describe(
            "Short compelling hook for the destination, 1-2 evocative sentences."
         ),
      diferencial: z
         .string()
         .describe(
            "One specific reason why this destination fits THIS traveler's profile over the others."
         ),
      ritmo: z
         .string()
         .describe(
            "Experience pace matching the traveler profile, e.g. Tranquilo, Activo / Aventura"
         ),
      duracion: z
         .string()
         .describe("Recommended stay, e.g. 2–3 días, 1 semana"),
      imagen: z
         .string()
         .optional()
         .describe(
            "Full https image URL from the destination image_url[1] database field. Omit when unavailable; never invent or shorten URLs.",
         ),
      accion: z
         .string()
         .optional()
         .describe(
            "ContinueConversation context string when user selects this destination. Default: 'Quiero ir a {nombre}'"
         ),
   }),
   component: null,
});

// ─── DestinationPicker ────────────────────────────────────────────────────────

const DestinationPicker = defineComponent({
   name: "DestinationPicker",
   description:
      "Gallery grid for destination options. ALWAYS use this (not Stack or Card) when presenting multiple travel destinations. Wrap DestinationCard items inside.",
   props: z.object({
      titulo: z.string().describe("Section heading above the grid"),
      descripcion: z
         .string()
         .optional()
         .describe("Optional short subtitle shown below the heading"),
      destinos: z
         .array(DestinationCard.ref)
         .describe(
            "Array of DestinationCard components — one per destination option. Minimum 2, maximum 4."
         ),
   }),
   component: null,
});

// ─── DestinationCarousel ─────────────────────────────────────────────────────

const DestinationCarousel = defineComponent({
   name: "DestinationCarousel",
   description:
      "Horizontal carousel for selectable destination options. Use this when the traveler must choose among multiple DestinationCard options.",
   props: z.object({
      titulo: z.string().describe("Section heading above the carousel"),
      descripcion: z
         .string()
         .optional()
         .describe("Optional short subtitle shown below the heading"),
      destinos: z
         .array(DestinationCard.ref)
         .describe(
            "Array of DestinationCard components — one per destination option. Minimum 2, maximum 4."
         ),
   }),
   component: null,
});

// ─── ItineraryPreview ────────────────────────────────────────────────────────

const ItineraryStop = defineComponent({
   name: "ItineraryStop",
   description:
      "A single stop in the proposed itinerary. Use one per destination in visit order.",
   props: z.object({
      nombre: z.string().describe("Destination name"),
      tipo: z.string().optional().describe("Destination type or category"),
      descripcion: z
         .string()
         .describe("Short grounded explanation of what happens at this stop"),
      duracion: z
         .string()
         .optional()
         .describe("Estimated time at this stop, e.g. 2h, 90 min"),
      rol: z
         .enum(["principal", "complemento"])
         .optional()
         .describe("Whether this stop is the principal destination or a complement"),
   }),
   component: null,
});

const ItineraryPreview = defineComponent({
   name: "ItineraryPreview",
   description:
      "Visual itinerary preview for Phase 6. Shows visit order, total duration, coherence assessment, and destination stops.",
   props: z.object({
      titulo: z.string().describe("Short itinerary title"),
      resumen: z.string().describe("One-sentence summary of the experience"),
      duracionTotal: z
         .string()
         .describe("Estimated total duration, e.g. 8h, 9–10h"),
      coherencia: z
         .enum(["light", "ideal", "long", "too_long"])
         .describe("Day-length/coherence outcome from the Phase 6 rules"),
      evaluacion: z
         .string()
         .describe("Grounded coherence assessment and next-step guidance"),
      stops: z
         .array(ItineraryStop.ref)
         .describe("Itinerary stops in logical visit order"),
   }),
   component: null,
});

// ─── Card (built-in OpenUI) ───────────────────────────────────────────────────

const openUIComponentRef = (name: string) => z.any().meta({ id: name });

const CardChild = z.union([
   openUIComponentRef("TextContent"),
   openUIComponentRef("MarkDownRenderer"),
   openUIComponentRef("CardHeader"),
   openUIComponentRef("Callout"),
   openUIComponentRef("TextCallout"),
   openUIComponentRef("CodeBlock"),
   openUIComponentRef("Image"),
   openUIComponentRef("ImageBlock"),
   openUIComponentRef("ImageGallery"),
   openUIComponentRef("Separator"),
   openUIComponentRef("HorizontalBarChart"),
   openUIComponentRef("RadarChart"),
   openUIComponentRef("PieChart"),
   openUIComponentRef("RadialChart"),
   openUIComponentRef("SingleStackedBarChart"),
   openUIComponentRef("ScatterChart"),
   openUIComponentRef("AreaChart"),
   openUIComponentRef("BarChart"),
   openUIComponentRef("LineChart"),
   openUIComponentRef("Table"),
   openUIComponentRef("TagBlock"),
   openUIComponentRef("Form"),
   openUIComponentRef("Buttons"),
   openUIComponentRef("Steps"),
   openUIComponentRef("ListBlock"),
   openUIComponentRef("FollowUpBlock"),
   openUIComponentRef("SectionBlock"),
   openUIComponentRef("Tabs"),
   openUIComponentRef("Carousel"),
   DestinationCard.ref,
   DestinationPicker.ref,
   DestinationCarousel.ref,
   ItineraryPreview.ref,
]);

const Card = defineComponent({
   name: "Card",
   description:
      "Vertical container for all content in a chat response. Children stack top to bottom automatically.",
   props: z.object({
      children: z.array(CardChild).optional(),
   }),
   component: null,
});

// ─── Library ──────────────────────────────────────────────────────────────────

export const travelChatLibrary = createLibrary({
   components: [
      Card,
      DestinationCard,
      DestinationPicker,
      DestinationCarousel,
      ItineraryStop,
      ItineraryPreview,
   ],
   root: "Card",
   componentGroups: [
      {
         name: "Travel — Destinations",
         components: [
            "DestinationCard",
            "DestinationPicker",
            "DestinationCarousel",
         ],
         notes: [
            "Use DestinationCarousel when presenting multiple selectable destination options.",
            "Use DestinationPicker only as a fallback when a static grid is explicitly better than a carousel.",
            "Always wrap DestinationCard items inside DestinationCarousel or DestinationPicker.",
            "Each DestinationCard must have a unique 'accion' that identifies the chosen destination.",
            "Keep 'narrativa' evocative (1-2 sentences). Keep 'diferencial' specific to this traveler.",
         ],
      },
      {
         name: "Travel — Itineraries",
         components: ["ItineraryPreview", "ItineraryStop"],
         notes: [
            "Use ItineraryPreview in Phase 6 when showing the proposed itinerary.",
            "Use ItineraryStop items inside ItineraryPreview.stops in logical visit order.",
            "Keep duration and coherence grounded in database results and Phase 6 rules.",
         ],
      },
   ],
});

// ─── PromptOptions ─────────────────────────────────────────────────────────────

export const travelPromptOptions = {
   examples: [
      `root = Card([carousel])
carousel = DestinationCarousel(
   "Tus dos opciones perfectas",
   "Basado en tu perfil, aquí tienes los destinos que mejor encajan:",
   [campeche, merida]
)
campeche = DestinationCard(
   "Campeche",
   "Ciudad Amurallada",
   "Península de Yucatán",
   "Una ciudad que parece un sueño pintado: murallas coloniales de colores frente al Golfo.",
   "Perfecto para tu ritmo tranquilo — callejear sin prisa es el plan.",
   "Tranquilo",
   "3–4 días",
   null,
   "Quiero ir a Campeche"
)
merida = DestinationCard(
   "Mérida",
   "Capital Cultural",
   "Península de Yucatán",
   "La ciudad blanca que nunca duerme: mercados, cenotes cercanos y gastronomía yucateca.",
   "Base ideal si quieres combinar cultura urbana con excursiones arqueológicas.",
   "Tranquilo / Cultural",
   "4–5 días",
   null,
   "Quiero ir a Mérida"
)
`,
   ],
};