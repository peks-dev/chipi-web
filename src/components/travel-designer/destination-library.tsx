// ✅ Componentes React con JSX — este archivo es solo para el Renderer del cliente
import {
   defineComponent,
   createLibrary,
   useTriggerAction,
} from "@openuidev/react-lang";
import { z } from "zod";
import type { ReactNode } from "react";
import { openuiChatLibrary } from "@openuidev/react-ui";
import {
   DestinationCardUI,
   DestinationCarouselUI,
   ItineraryPreviewUI,
} from "./openUiCustom";

// Reusamos los schemas del spec file para evitar duplicación
// Solo definimos los renderers JSX aquí

// ─── DestinationCard ──────────────────────────────────────────────────────────
// Componente individual de destino. El agente genera uno por cada opción.
// Usa useTriggerAction (hook de react-lang) para disparar ContinueConversation
// cuando el usuario hace clic en "Elegir este".

type DestinationCardProps = {
   nombre: string;
   tipo: string;
   region: string;
   narrativa: string;
   diferencial: string;
   ritmo: string;
   duracion: string;
   imagen?: string;
   accion?: string;
};

const DestinationCardComponent = ({
   props,
}: {
   props: DestinationCardProps;
}) => {
   const triggerAction = useTriggerAction();

   return (
      <DestinationCardUI
         nombre={props.nombre}
         tipo={props.tipo}
         region={props.region}
         ritmo={props.ritmo}
         duracion={props.duracion}
         narrativa={props.narrativa}
         diferencial={props.diferencial}
         imagen={props.imagen}
         accion={props.accion}
         onSelect={(accion) =>
            triggerAction(accion ?? `Quiero ir a ${props.nombre}`, undefined, {
               type: "ContinueConversation",
            })
         }
      />
   );
};

const DestinationCard = defineComponent({
   name: "DestinationCard",
   description:
      "Card for a single destination option with image, narrative, differentiator and a select button. Wrap inside DestinationPicker — never render standalone.",
   props: z.object({
      nombre: z.string().describe("Destination name, e.g. Campeche"),
      tipo: z
         .string()
         .describe(
            "Destination type label, e.g. Pueblo Mágico, Ciudad Colonial, Zona Arqueológica",
         ),
      region: z
         .string()
         .describe("Geographic cluster or region, e.g. Península de Yucatán"),
      narrativa: z
         .string()
         .describe(
            "Short compelling hook for the destination, 1-2 evocative sentences.",
         ),
      diferencial: z
         .string()
         .describe(
            "One specific reason why this destination fits THIS traveler's profile over the others.",
         ),
      ritmo: z
         .string()
         .describe(
            "Experience pace matching the traveler profile, e.g. Tranquilo, Activo / Aventura",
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
            "ContinueConversation context string when user selects this destination. Default: 'Quiero ir a {nombre}'",
         ),
   }),
   component: DestinationCardComponent,
});

// ─── DestinationPicker ────────────────────────────────────────────────────────
// Grid contenedor. El agente siempre usa este componente como raíz cuando
// presenta múltiples opciones de destino. renderNode renderiza cada tarjeta.

type DestinationPickerProps = {
   titulo: string;
   descripcion?: string;
   destinos?: unknown[];
};

const DestinationPickerComponent = ({
   props,
   renderNode,
}: {
   props: DestinationPickerProps;
   renderNode: (value: unknown) => ReactNode;
}) => {
   return (
      <section className="flex flex-col gap-6">
         {/* Encabezado */}
         <header className="flex flex-col gap-1">
            <h2 className="text-xl font-bold">{props.titulo}</h2>
            {props.descripcion && <p className="">{props.descripcion}</p>}
         </header>
         {/* Grid de tarjetas — 1 col mobile, 2 col sm+ */}
         <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {(props.destinos ?? []).map((card, i) => (
               <ul key={i} className="h-full">
                  {renderNode(card)}
               </ul>
            ))}
         </div>
      </section>
   );
};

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
            "Array of DestinationCard components — one per destination option. Minimum 2, maximum 4.",
         ),
   }),
   component: DestinationPickerComponent,
});

// ─── DestinationCarousel ─────────────────────────────────────────────────────
// Carrusel custom para opciones seleccionables. Recibe DestinationCard refs y
// delega navegación/scroll al renderer React.

type DestinationCarouselProps = {
   titulo: string;
   descripcion?: string;
   destinos?: unknown[];
};

const DestinationCarouselComponent = ({
   props,
   renderNode,
}: {
   props: DestinationCarouselProps;
   renderNode: (value: unknown) => ReactNode;
}) => {
   return (
      <DestinationCarouselUI
         titulo={props.titulo}
         descripcion={props.descripcion}
         destinos={props.destinos ?? []}
         renderNode={renderNode}
      />
   );
};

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
            "Array of DestinationCard components — one per destination option. Minimum 2, maximum 4.",
         ),
   }),
   component: DestinationCarouselComponent,
});

// ─── ItineraryPreview ────────────────────────────────────────────────────────

type ItineraryStopProps = {
   nombre: string;
   tipo?: string;
   descripcion: string;
   duracion?: string;
   rol?: "principal" | "complemento";
};

type ItineraryStopSubComponent = {
   type: "element";
   typeName: string;
   props: ItineraryStopProps;
   partial: boolean;
};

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
   component: () => null,
});

type ItineraryPreviewProps = {
   titulo: string;
   resumen: string;
   duracionTotal: string;
   coherencia: "light" | "ideal" | "long" | "too_long";
   evaluacion: string;
   stops: ItineraryStopSubComponent[];
};

const ItineraryPreviewComponent = ({
   props,
}: {
   props: ItineraryPreviewProps;
}) => {
   return (
      <ItineraryPreviewUI
         titulo={props.titulo}
         resumen={props.resumen}
         duracionTotal={props.duracionTotal}
         coherencia={props.coherencia}
         evaluacion={props.evaluacion}
         stops={props.stops.map((stop) => stop.props)}
      />
   );
};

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
   component: ItineraryPreviewComponent,
});

// ─── Library combinada ────────────────────────────────────────────────────────
// Fusiona la librería estándar del chat con los componentes del travel designer.
// ChatMessage.tsx debe usar esta library en el <Renderer />.

export const travelChatLibrary = createLibrary({
   components: [
      ...Object.values(openuiChatLibrary.components),
      DestinationCard,
      DestinationPicker,
      DestinationCarousel,
      ItineraryStop,
      ItineraryPreview,
   ],
   root: openuiChatLibrary.root,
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
   "Seleccionar"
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
   "Seleccionar"
)
`,
   ],
};
