import type { Locale } from "./config";

export const messages = {
   en: {
      localeSwitch: {
         label: "Switch language",
         shortLabel: "EN",
      },
      navbar: {
         home: "Home",
         tours: "Tours",
         map: "Map",
         designer: "Designer",
         menu: "Menu",
         close: "Close",
         contact: "Contact",
         legal: "Legal",
         terms: "Terms and Conditions",
         cookies: "Cookie Policy",
      },
      landing: {
         hero: {
            brand: "chipi - chipi",
            title: "tours",
            subtitle: "private and relaxed",
            toursCta: "tour catalog",
            designerCta: "design a tour",
         },
         journaling: {
            eyebrow: "private tour",
            title: "how we travel",
            steps: [
               {
                  number: "1",
                  label: "departure",
                  description: "I pick you up wherever you are",
               },
               {
                  number: "2",
                  label: "main destination",
                  description: "no rush, enjoy to the fullest",
               },
               {
                  number: "3",
                  label: "nearby place",
                  description: "interesting site or natural beauty",
               },
               {
                  number: "4",
                  label: "local food",
                  description: "a break to savor the area",
               },
               {
                  number: "5",
                  label: "return to Mérida",
                  description: "your afternoon free in the city",
               },
            ],
         },
         custom: {
            eyebrow: "tailored tour",
            title: "customize your adventure",
            subtitle: "this is your trip, we build it together",
            options: [
               {
                  title: "Modify destinations",
                  text: "Add, remove, or create a route from scratch tailored to you.",
               },
               {
                  title: "Change the meal",
                  text: "Choose another restaurant or go to one you have in mind.",
               },
               {
                  title: "Adjust schedules",
                  text: "Set the time at each place, including departure and duration.",
               },
            ],
         },
         gallery: {
            eyebrow: "Destination types",
            exploreMap: "Explore map",
            previousCategory: "Previous category",
            nextCategory: "Next category",
            showCategory: "Show category",
            items: [
               {
                  title: "Colonial cities",
                  subtitle: "Architecture, plazas, and streets.",
                  imageAlt: "Colonial city in the Mexican peninsula",
               },
               {
                  title: "Magical towns",
                  subtitle: "Color, tradition, and layers of history.",
                  imageAlt: "Magical town in the Mexican peninsula",
               },
               {
                  title: "Crystal-clear cenotes",
                  subtitle: "Fresh water, limestone, and natural oasis.",
                  imageAlt: "Natural cenote in the Mexican peninsula",
               },
               {
                  title: "Beautiful beaches",
                  subtitle: "Open horizon, sea salt, and bright light.",
                  imageAlt: "Beach in the Mexican peninsula",
               },
               {
                  title: "Archaeological sites",
                  subtitle: "Stone, monumental scale, and living memory.",
                  imageAlt: "Archaeological site in the Mexican peninsula",
               },
               {
                  title: "Jungle and wildlife",
                  subtitle: "Humid trails and dense nature.",
                  imageAlt: "Natural jungle landscape in the Mexican peninsula",
               },
               {
                  title: "Colonial haciendas",
                  subtitle: "Detailed architecture and material heritage.",
                  imageAlt: "Historic hacienda in the Mexican peninsula",
               },
               {
                  title: "Interesting museums",
                  subtitle: "Curated narrative and historical detail.",
                  imageAlt: "Representative museum in the Mexican peninsula",
               },
            ],
         },
         transport: {
            eyebrow: "transport service",
            title: "where to?",
            features: [
               "free cancellation up to 24h before",
               "price per trip, no complications",
               "book with just a 10% deposit",
            ],
            destinations: ["airports", "hotels", "destinations"],
         },
         about: {
            toursCta: "tour catalog",
            designerCta: "tour creator",
            card: {
               role: "Tour Guide",
               about: "I live in Río Lagartos, Yucatán, and I have spent years exploring this region and falling in love with it. My passion is showing you the best of these places in a calm and authentic way. I am not an agency. I am a person like you, wanting you to experience something unique.",
               contact: "contact",
               phone: "Phone",
               facebook: "Facebook",
               tapToFlip: "tap to flip",
               aboutMe: "about me",
               traits: {
                  origin: "Yucatecan",
                  sport: "Basketball player",
                  food: "Big eater",
               },
            },
         },
         shared: {
            eyebrow: "option to save",
            title: "Join in tours",
            benefits: [
               { label: "reduced price" },
               { label: "same experience" },
               { label: "meet people" },
            ],
         },
      },
      toursPage: {
         eyebrow: "Tours from Mérida",
         title: "Find the tour that fits your pace.",
         description:
            "Explore chipi-chipi's experience catalog and filter by what matters most to you.",
         activeTours: "active tours",
         budgetRange: "Budgets between ${min} and ${max}",
         departure: "Departure from Mérida",
         sort: "Sort",
         filters: "Filters",
         resultSummary: "{count} tours",
         filtersSummary: "{count} filters",
         searchPlaceholder: "Search tour or destination",
         sortOptions: {
            recommended: "Recommended",
            priceAsc: "Price ↑",
            priceDesc: "Price ↓",
            durationAsc: "Duration ↑",
         },
         filterPanel: {
            title: "Filters",
            clear: "Clear",
            close: "Close filters",
            experience: "Experience type",
            physicalIntensity: "Physical intensity",
            duration: "Duration",
            price: "Price",
            active: "{count} active",
         },
         empty: {
            title: "No matches found",
            description:
               "Adjust the filters or clear the search to see the full tour catalog again.",
         },
         card: {
            duration: "duration",
            from: "from",
            viewTour: "View tour",
            sharedOption: "Shared option",
         },
         detail: {
            close: "Close tour detail",
            dominantExperience: "Dominant experience",
            estimatedDuration: "estimated duration",
            physicalIntensity: "physical intensity",
            destinations: "destinations",
            destinationsToVisit: "Destinations you'll visit",
            includes: "What's included",
            excludes: "What's not included",
            price: "Price",
            basePrice: "Base price",
            shareTour: "Share tour",
            copiedLink: "Link copied",
            shareFailed: "Could not share",
            designShort: "Design",
            designFromTour: "Design from this tour",
            shareTitleFallback: "chipi-chipi tour",
            shareTextFallback: "Take a look at this chipi-chipi tour",
            previousImage: "View previous image",
            nextImage: "View next image",
            sharedOption: "Shared option",
            sharedOptionDescription:
               "Can be booked as a private or shared tour.",
         },
         quickFilters: {
            sharedOption: "Shared option",
         },
      },
      mapPage: {
         clearFilters: "Clear filters",
         seeAllDestinations: "See all destinations",
         noActiveFilters: "There are no active filters",
         visibleDestinations: "{count} destinations",
         previousImage: "View previous image",
         nextImage: "View next image",
         imageIndicator: "View image {current} of {total}",
         noImage: "no image",
         reservationRequired: "Reservation required",
         logistics: "Logistics",
         fromMerida: "{value} km from Mérida",
         driveTime: "~{value} min by car",
         visitTime: "{value} h visit",
         bestTime: "Best: {value}",
         weather: "Weather: {value}",
         experience: "Experience",
         energy: "energy {value}",
         pace: "pace {value}",
         categories: "Categories",
         levels: "Levels",
         intensity: "Intensity",
         exclusivity: "Exclusivity",
         crowdLevel: "Crowd level",
         whatMakesItSpecial: "What makes it special",
         guideTip: "Guide tip",
      },
      travelDesigner: {
         title: "Travel Designer - chipi-chipi",
         loading: "Loading Travel Designer...",
         betaWarning: {
            title: "Experimental Feature",
            subtitle: "AI-powered assistant in beta",
            message:
               "Chipi Designer is an experimental chatbot powered by AI. It may occasionally produce inaccurate, incomplete, or unexpected responses. Please verify all recommendations before making decisions.",
            understand: "I understand",
         },
         welcome: {
            agentName: "Chipi Designer",
            title: "Yucatán Peninsula Relaxed Tour Designer",
            description:
               "Share the experience you're looking for and we'll design your perfect tour across the Mexican peninsula together.",
            starters: [
               "Family tour for all ages",
               "Dive into Mayan culture",
               "Authentic Yucatán, off the beaten path",
            ],
         },
         starterPrompts: [
            "We're traveling as a family with kids and grandparents, I want to plan something that works for everyone",
            "I'm traveling to Mérida and want to immerse myself in Mayan culture",
            "I want to plan something away from the typical tourist scene and discover the most authentic side of Yucatán",
         ],
         composer: {
            placeholder:
               "What do you want to experience during your visit to the Peninsula?",
            stop: "Stop",
            send: "Send",
            hint: "Enter to send · Shift + Enter for a new line",
         },
         thinking: "Thinking...",
      },
      legal: {
         section: "Legal",
         terms: {
            title: "Terms and Conditions",
            description:
               "Replace this content with the final version of your terms and conditions. This page is already linked from the menu.",
            paragraphs: [
               "Here you can describe the conditions for using the site, the scope of your services, limitations of liability, reservation policies, cancellation terms, payments, and any other applicable provisions.",
               "If you need a more complete structure, you can split this content into sections with subtitles to improve readability.",
            ],
         },
         cookies: {
            title: "Cookie Policy",
            description:
               "Replace this content with the final version of your cookie policy. The route is already created and linked from the menu.",
            paragraphs: [
               "Here you can explain which cookies the site uses, what they are used for, whether there are third-party cookies, and how the user can manage them.",
               "You can also include information about analytics, browsing preferences, and the available mechanisms to withdraw consent when applicable.",
            ],
         },
      },
   },
   es: {
      localeSwitch: {
         label: "Cambiar idioma",
         shortLabel: "ES",
      },
      navbar: {
         home: "Inicio",
         tours: "Tours",
         map: "Mapa",
         designer: "Diseñador",
         menu: "Menú",
         close: "Cerrar",
         contact: "Contacto",
         legal: "Legal",
         terms: "Términos y Condiciones",
         cookies: "Política de Cookies",
      },
      landing: {
         hero: {
            brand: "chipi - chipi",
            title: "tours",
            subtitle: "privados y relajados",
            toursCta: "catálogo de tours",
            designerCta: "diseñar tour",
         },
         journaling: {
            eyebrow: "tour privado",
            title: "cómo viajamos",
            steps: [
               {
                  number: "1",
                  label: "salida",
                  description: "te recojo donde estés",
               },
               {
                  number: "2",
                  label: "destino principal",
                  description: "sin prisa, disfrútalo al máximo",
               },
               {
                  number: "3",
                  label: "lugar cercano",
                  description: "sitio interesante o belleza natural",
               },
               {
                  number: "4",
                  label: "comida local",
                  description: "una pausa para saborear la zona",
               },
               {
                  number: "5",
                  label: "regreso a Mérida",
                  description: "tu tarde libre en la ciudad",
               },
            ],
         },
         custom: {
            eyebrow: "tour a medida",
            title: "personaliza tu aventura",
            subtitle: "este es tu viaje, lo construimos contigo",
            options: [
               {
                  title: "Modifica destinos",
                  text: "Agrega, quita o crea una ruta desde cero pensada para ti.",
               },
               {
                  title: "Cambia la comida",
                  text: "Elige otro restaurante o ve a uno que ya tengas en mente.",
               },
               {
                  title: "Ajusta horarios",
                  text: "Define el tiempo en cada lugar, incluyendo salida y duración.",
               },
            ],
         },
         gallery: {
            eyebrow: "Tipos de destinos",
            exploreMap: "Explorar mapa",
            previousCategory: "Categoría anterior",
            nextCategory: "Siguiente categoría",
            showCategory: "Mostrar categoría",
            items: [
               {
                  title: "Ciudades coloniales",
                  subtitle: "Arquitectura, plazas y calles con ritmo lento.",
                  imageAlt: "Ciudad colonial de la península mexicana",
               },
               {
                  title: "Pueblos mágicos",
                  subtitle: "Color, tradición y capas de historia cotidiana.",
                  imageAlt: "Pueblo mágico de la península mexicana",
               },
               {
                  title: "Cenotes cristalinos",
                  subtitle: "Agua fresca, piedra caliza y oasis natural.",
                  imageAlt: "Cenote natural en la península mexicana",
               },
               {
                  title: "Playas hermosas",
                  subtitle: "Horizonte abierto, sal marina y luz intensa.",
                  imageAlt: "Playa de la península mexicana",
               },
               {
                  title: "Zonas arqueológicas",
                  subtitle: "Piedra, escala monumental y memoria viva.",
                  imageAlt: "Zona arqueológica de la península mexicana",
               },
               {
                  title: "Selva y fauna",
                  subtitle: "Senderos húmedos y naturaleza cerrada.",
                  imageAlt: "Paisaje natural de selva en la península mexicana",
               },
               {
                  title: "Haciendas coloniales",
                  subtitle: "Arquitectura detallada y herencia material.",
                  imageAlt: "Hacienda histórica de la península mexicana",
               },
               {
                  title: "Museos interesantes",
                  subtitle: "Objetos, narrativa curada y detalle histórico.",
                  imageAlt: "Museo representativo de la península mexicana",
               },
            ],
         },
         transport: {
            eyebrow: "servicio de transporte",
            title: "¿a dónde?",
            features: [
               "cancelación gratis hasta 24h antes",
               "precio por viaje, sin complicaciones",
               "reserva con solo 10% de anticipo",
            ],
            destinations: ["aeropuertos", "hoteles", "destinos"],
         },
         about: {
            toursCta: "catálogo de tours",
            designerCta: "creador de tours",
            card: {
               role: "Guía de tours",
               about: "Vivo en Río Lagartos, Yucatán, explorando y enamorándome de esta región desde hace años. Mi pasión es mostrarte lo mejor de estos lugares de forma tranquila y auténtica. No soy una agencia, soy una persona como tú que quiere que vivas algo único.",
               contact: "contacto",
               phone: "Teléfono",
               facebook: "Facebook",
               tapToFlip: "toca para voltear",
               aboutMe: "sobre mí",
               traits: {
                  origin: "Yucateco",
                  sport: "Basketbolista",
                  food: "Comelón",
               },
            },
         },
         shared: {
            eyebrow: "opción para ahorrar",
            title: "viaja con otros, paga menos",
            benefits: [
               { label: "precio reducido" },
               { label: "misma experiencia" },
               { label: "conoces gente" },
            ],
         },
      },
      toursPage: {
         eyebrow: "Tours desde Mérida",
         title: "Encuentra el tour que se ajusta a tu ritmo.",
         description:
            "Explora el catálogo de experiencias de chipi-chipi y filtra por lo que más te interesa.",
         activeTours: "tours activos",
         budgetRange: "Presupuestos entre ${min} y ${max}",
         departure: "Salida desde Mérida",
         sort: "Ordenar",
         filters: "Filtros",
         resultSummary: "{count} tours",
         filtersSummary: "{count} filtros",
         searchPlaceholder: "Buscar tour o destino",
         sortOptions: {
            recommended: "Recomendados",
            priceAsc: "Precio ↑",
            priceDesc: "Precio ↓",
            durationAsc: "Duración ↑",
         },
         filterPanel: {
            title: "Filtros",
            clear: "Limpiar",
            close: "Cerrar filtros",
            experience: "Tipo de experiencia",
            physicalIntensity: "Intensidad física",
            duration: "Duración",
            price: "Precio",
            active: "{count} activas",
         },
         empty: {
            title: "No hubo coincidencias",
            description:
               "Ajusta los filtros o limpia la búsqueda para volver a ver el catálogo completo de tours.",
         },
         card: {
            duration: "duración",
            from: "desde",
            viewTour: "Ver tour",
            sharedOption: "Opción compartida",
         },
         detail: {
            close: "Cerrar detalle del tour",
            dominantExperience: "Experiencia dominante",
            estimatedDuration: "duración estimada",
            physicalIntensity: "intensidad física",
            destinations: "destinos",
            destinationsToVisit: "Destinos que visitarás",
            includes: "Qué incluye",
            excludes: "Qué no incluye",
            price: "Precio",
            basePrice: "Precio base",
            shareTour: "Compartir tour",
            copiedLink: "Link copiado",
            shareFailed: "No se pudo compartir",
            designShort: "Diseñar",
            designFromTour: "Diseñar a partir de este tour",
            shareTitleFallback: "Tour chipi-chipi",
            shareTextFallback: "Mira este tour de chipi-chipi",
            previousImage: "Ver imagen anterior",
            nextImage: "Ver imagen siguiente",
            sharedOption: "Opción compartida",
            sharedOptionDescription:
               "Se puede reservar en modalidad privada o compartida.",
         },
         quickFilters: {
            sharedOption: "Opción compartida",
         },
      },
      mapPage: {
         clearFilters: "Limpiar filtros",
         seeAllDestinations: "Ver todos los destinos",
         noActiveFilters: "No hay filtros activos",
         visibleDestinations: "{count} destinos",
         previousImage: "Ver imagen anterior",
         nextImage: "Ver imagen siguiente",
         imageIndicator: "Ver imagen {current} de {total}",
         noImage: "sin imagen",
         reservationRequired: "Requiere reserva",
         logistics: "Logística",
         fromMerida: "{value} km de Mérida",
         driveTime: "~{value} min en auto",
         visitTime: "{value} h de visita",
         bestTime: "Mejor: {value}",
         weather: "Clima: {value}",
         experience: "Experiencia",
         energy: "energía {value}",
         pace: "ritmo {value}",
         categories: "Categorías",
         levels: "Niveles",
         intensity: "Intensidad",
         exclusivity: "Exclusividad",
         crowdLevel: "Afluencia",
         whatMakesItSpecial: "Lo que lo hace especial",
         guideTip: "Tip del guía",
      },
      travelDesigner: {
         title: "Travel Designer - chipi-chipi",
         loading: "Cargando Travel Designer...",
         betaWarning: {
            title: "Función Experimental",
            subtitle: "Asistente con IA en fase beta",
            message:
               "Chipi Designer es un chatbot experimental impulsado por IA. Ocasionalmente puede generar respuestas inexactas, incompletas o inesperadas. Por favor, verifica todas las recomendaciones antes de tomar decisiones.",
            understand: "Entendido",
         },
         welcome: {
            agentName: "Chipi Designer",
            title: "Diseñador de tours tranquilos peninsular",
            description:
               "Comparte la experiencia que andas buscando para diseñar juntos un tour dentro de la península mexicana.",
            starters: [
               "Tour familiar para todas las edades",
               "Conocer mejor la cultura maya",
               "Yucatán auténtico, sin masas",
            ],
         },
         starterPrompts: [
            "Viajamos en familia con niños y abuelos, quiero planear algo que funcione para todos",
            "Voy a viajar a Mérida y quiero sumergirme en la cultura Maya",
            "Quiero planear algo alejado del turismo típico y descubrir el Yucatán más auténtico",
         ],
         composer: {
            placeholder: "¿Qué quieres vivir en tu visita a la Península?",
            stop: "Detener",
            send: "Enviar",
            hint: "Enter para enviar · Shift + Enter para salto de línea",
         },
         thinking: "Pensando...",
      },
      legal: {
         section: "Legal",
         terms: {
            title: "Términos y Condiciones",
            description:
               "Sustituye este contenido por la versión final de tus términos y condiciones. Esta página ya está lista para enlazarse desde el menú.",
            paragraphs: [
               "Aquí puedes describir las condiciones de uso del sitio, los alcances de tus servicios, limitaciones de responsabilidad, políticas de reserva, cancelación, pagos y cualquier otra disposición aplicable.",
               "Si necesitas una estructura más completa, puedes dividir este contenido en secciones con subtítulos para mejorar la lectura.",
            ],
         },
         cookies: {
            title: "Política de Cookies",
            description:
               "Sustituye este contenido por la versión final de tu política de cookies. La ruta ya está creada y enlazada desde el menú.",
            paragraphs: [
               "Aquí puedes explicar qué cookies utiliza el sitio, con qué finalidad se usan, si existen cookies de terceros y cómo puede gestionarlas la persona usuaria.",
               "También puedes incluir información sobre analítica, preferencias de navegación y los mecanismos disponibles para retirar el consentimiento cuando corresponda.",
            ],
         },
      },
   },
} as const;

export type Dictionary = (typeof messages)[Locale];

export function getDictionary(locale: Locale): Dictionary {
   return messages[locale];
}
