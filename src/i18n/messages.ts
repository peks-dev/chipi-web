import type { Locale } from "./config";

export const messages = {
   en: {
      localeSwitch: {
         label: "Switch language",
         shortLabel: "EN",
      },
      privacyConsent: {
         title: "Privacy preferences",
         description:
            "We use necessary technologies to operate the site. With your consent, we also use Umami for aggregated analytics so we can improve navigation and Travel Designer conversion. We do not send names, emails, phone numbers, or free-form chat text to analytics events.",
         acceptAnalytics: "Accept analytics",
         rejectAnalytics: "Only necessary",
         privacyNotice: "Read Privacy Notice",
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
          privacy: "Privacy Notice",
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
         budgetRange: "Budgets between {min} and {max}",
         departure: "Departure from Mérida",
         sort: "Sort",
         filters: "Filters",
         resultSummary: "{count} tours",
         filtersSummary: "{count} filters",
         searchPlaceholder: "Search tour or destination",
         currencyToggle: "Change currency",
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
            privateOption: "Private tour",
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
            shareTour: "Share tour",
            copiedLink: "Link copied",
            shareFailed: "Could not share",
            designShort: "Design",
            designFromTour: "Design from this tour",
            shareTitleFallback: "chipi-chipi tour",
            shareTextFallback: "Take a look at this chipi-chipi tour",
            previousImage: "View previous image",
            nextImage: "View next image",
            modalityShared: "Shared",
            modalityPrivate: "Private",
            modalitySharedDescription:
               "Join other travelers. Fixed price per person.",
            modalityPrivateDescription:
               "Just your group. Price per person depends on group size.",
            perPerson: "per person",
            total: "Total",
            traveler: "traveler",
            travelers: "travelers",
            calculator: {
               title: "Calculate your group price",
               adults: "Adults",
               children: "Children",
               childPrice: "per child",
               decrease: "Decrease",
               increase: "Increase",
            },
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
         exitWarning: {
            title: "Leave this conversation?",
            subtitle: "Your current chat will be lost",
            message:
               "If you leave Travel Designer now, the conversation and recommendations generated in this session will not be saved.",
            stay: "Stay here",
            leave: "Leave anyway",
            close: "Close warning",
         },
         welcome: {
            agentName: "Chipi Designer",
            title: "Yucatán Peninsula Relaxed Tour Designer",
            description:
               "Share the experience you're looking for and we'll design together.",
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
            placeholder: "What do you want to experience?",
            stop: "Stop",
            send: "Send",
            cleanChat: "Clean chat",
         },
         thinking: "Thinking...",
      },
      legal: {
         section: "Legal",
terms: {
             title: "Terms and Conditions",
             description:
                "These terms and conditions govern the use of the chipi-chipi website and services. Please read them carefully before using our platform.",
             content: [
                {
                   title: "I. General Information",
                   paragraphs: [
                      "chipi-chipi is a private tour service operated by Abraham Jesús Marrufo Tabasco, a natural person engaged in tourism activities in Yucatán, Mexico.",
                      "The website www.chipi-chipi.com is an informational platform that displays tour options and prices, and allows users to interact with our AI chatbot (Travel Designer) to receive personalized recommendations.",
                      "By using our website and services, you agree to these terms and conditions in full.",
                   ],
                },
                {
                   title: "II. Nature of the Service",
                   paragraphs: [
                      "chipi-chipi offers private tours operated directly by us. We are NOT an intermediary or agency acting on behalf of third parties; we are the direct provider of the tourism services shown on this website.",
                      "All tours, transport services, and related experiences are designed, organized, and delivered by chipi-chipi.",
                   ],
                },
                {
                   title: "III. Services Offered",
                   paragraphs: [
                      "Private Tours: Customized experiences with flexible schedules, comfortable transportation, and routes tailored to the client's preferences. Minimum of 2 participants per tour.",
                      "Transport Service: Transportation between hotels, airports, and main destinations in Yucatán, Campeche, and Quintana Roo.",
                      "Main destinations include: archaeological zones, beaches, cenotes, haciendas, city tours, and hotel/airport transfers.",
                   ],
                },
                {
                   title: "IV. Pricing and Payments",
                   paragraphs: [
                      "Prices displayed on the website are real, per person, and set in US dollars (USD). Private tour prices vary with group size. Amounts shown in other currencies, such as Mexican pesos (MXN), are reference conversions at our business exchange rate.",
                      "No discounts are offered for senior citizens or other groups.",
                      "Payment methods accepted: Cash, PayPal, and MercadoPago.",
                      "For transport services, a 10% deposit is required to secure the reservation.",
                   ],
                },
                {
                   title: "V. Reservations",
                   paragraphs: [
                      "Reservations are made exclusively through WhatsApp at +52 999 447 3364.",
                      "The website does not process payments or reservations directly; its purpose is informational and to facilitate initial contact through the Travel Designer chatbot.",
                      "For detailed information about how we handle your personal data through our chatbot, please refer to our Privacy Notice.",
                   ],
                },
                {
                   title: "VI. Cancellation Policy",
                   paragraphs: [
                      "Tours: Free cancellation up to 24 hours before the scheduled tour. Cancellations made less than 24 hours in advance are non-refundable.",
                      "Transport: Free cancellation up to 24 hours before the scheduled service. Cancellations made less than 24 hours in advance are non-refundable.",
                      "To cancel or modify a reservation, please contact us via WhatsApp at +52 999 447 3364.",
                   ],
                },
                {
                   title: "VII. User Responsibilities",
                   paragraphs: [
                      "Users must be ready at the agreed meeting point at the scheduled time.",
                      "Users are responsible for their personal belongings during the tour.",
                      "Minors must be accompanied by a parent or legal guardian at all times.",
                   ],
                },
                {
                   title: "VIII. Limitation of Liability",
                   paragraphs: [
                      "chipi-chipi is not responsible for delays, changes, or cancellations caused by force majeure events including but not limited to: extreme weather conditions, natural disasters, road closures, government actions, or any other circumstances beyond our control.",
                      "In case of changes due to force majeure, we will offer alternative dates or routes at no additional cost.",
                      "chipi-chipi is not liable for any personal injury, property damage, or losses incurred during the tour that are not directly caused by our negligence.",
                   ],
                },
                {
                   title: "IX. Photography and Image Rights",
                   paragraphs: [
                      "During tours, photographs and videos may be taken for promotional and marketing purposes.",
                      "Clients who do not wish to appear in promotional materials must notify the guide before the tour begins.",
                      "chipi-chipi may use these materials on its website, social media, and marketing materials without additional compensation.",
                   ],
                },
                {
                   title: "X. Third-Party Links",
                   paragraphs: [
                      "Our website may contain links to social media platforms (Facebook and others). We are not responsible for the privacy practices or content of these external platforms.",
                      "Users are encouraged to review the terms and privacy policies of any third-party services they access through our website.",
                   ],
                },
                {
                   title: "XI. Travel Designer Chatbot",
                   paragraphs: [
                      "Our Travel Designer is an AI-powered chatbot that helps you create personalized tour proposals. To contact you with recommendations, this chatbot may request your name, email address, phone number, travel preferences, and any additional notes you choose to share.",
                      "The chatbot uses automated AI processing through OpenRouter (openrouter.ai). Its logic consists of analyzing the information you provide, comparing it with available tour and destination context, and generating suggested routes or follow-up questions. These outputs are recommendations only and do not create an automatic reservation, payment obligation, or final decision without human confirmation.",
                      "Travel Designer uses observability tools such as Laminar to help us detect errors, measure latency, review technical traces, and improve service quality. You may request human review or object to automated processing by contacting us through the channels in the Privacy Notice.",
                      "Please avoid sharing sensitive or unnecessary personal information in the chatbot. AI-generated recommendations may occasionally be inaccurate or unexpected, so verify all recommendations before making decisions.",
                   ],
                },
                {
                   title: "XII. Changes to Terms",
                   paragraphs: [
                      "chipi-chipi reserves the right to modify these terms and conditions at any time without prior notice.",
                      "Changes will take effect immediately upon publication on this website.",
                   ],
                },
                {
                   title: "XIII. Governing Law and Jurisdiction",
                   paragraphs: [
                      "These terms are governed by the laws of the United Mexican States.",
                      "Any dispute arising from the use of this website or our services shall be subject to the jurisdiction of the courts of Yucatán, Mexico.",
                   ],
                },
                {
                   title: "XIV. Contact",
                   paragraphs: [
                      "For reservations and inquiries, contact us via WhatsApp: +52 999 447 3364.",
                      "For matters related to your personal data and privacy, please refer to our Privacy Notice.",
                   ],
                },
             ],
          },
privacy: {
             title: "Privacy Notice",
             description:
                "This privacy notice describes how chipi-chipi collects, uses, and protects your personal data in accordance with Mexico's Federal Law for the Protection of Personal Data Held by Private Parties (LFPDPPP).",
             content: [
                {
                   title: "Simplified Privacy Notice",
                   paragraphs: [
                      "Controller: Abraham Jesús Marrufo Tabasco, located at C 17 C 10 y 14, sin número, Río Lagartos, Yucatán, CP 97720, Mexico.",
                      "Data processed: contact details, travel preferences, Travel Designer conversation data and technical observability data, website analytics events, and connection/device information. We do not intentionally request sensitive personal data.",
                      "Main purposes: provide tourism information, prepare personalized tour proposals, contact you, operate Travel Designer, detect errors, measure performance, and understand aggregated website use. Optional purposes that require your consent include promotional communications and non-essential analytics where applicable.",
                      "You may limit use or disclosure and exercise your ARCO rights by contacting: ajmtc9@outlook.com. This simplified notice is complemented by the full Privacy Notice below.",
                   ],
                },
                {
                   title: "I. Data Controller",
                   paragraphs: [
                      "The entity responsible for the processing of your personal data is: Abraham Jesús Marrufo Tabasco, located at C 17 C 10 y 14, sin número, Río Lagartos, Yucatán, CP 97720, Mexico.",
                      "Email: ajmtc9@outlook.com | Phone: (999) 417-6764",
                   ],
                },
                {
                   title: "II. Personal Data We Collect",
                   paragraphs: [
                      "Through our website and the Travel Designer (AI chatbot), we may collect the following personal data when you choose to provide it: full name, email address, phone number, travel preferences, requested destinations, dates, group size, budget, and additional notes related to your tour request.",
                      "For technical observability and service improvement, we may also process Travel Designer conversation traces, input and output tokens, latency, errors, agent tool calls or technical events, and aggregated website usage events.",
                      "We do NOT intentionally collect sensitive personal data such as financial information, medical data, biometric data, ethnic origin, religious beliefs, political affiliation, sexual orientation, or union membership. Please do not provide sensitive or unnecessary personal information through the chatbot or analytics-related interactions.",
                   ],
                },
                {
                   title: "III. Purpose of Data Processing",
                   paragraphs: [
                      "Purposes that do not require separate consent because they are necessary to provide the requested service: responding to your inquiry, preparing a personalized tour proposal, contacting you about that request, operating the website and Travel Designer, maintaining security, preventing abuse, detecting technical errors, measuring latency and performance, and keeping evidence of requests when necessary.",
                      "Purposes that may require consent or may be limited by you: sending promotional communications, newsletters, or marketing content; and using non-essential analytics or tracking technologies when they process personal data beyond what is strictly necessary.",
                      "Analytics purposes: To measure visited pages, traffic sources, aggregated events, and non-invasive usage metrics through Umami so we can improve navigation, content, and conversion toward contact or tour design. We do not intentionally send names, emails, phone numbers, free-form chat text, or unnecessary personal data to Umami events.",
                      "We do not use your data for unrelated or analogous purposes without providing the legally required notice or obtaining consent when applicable.",
                   ],
                },
                {
                   title: "IV. AI and Automated Processing",
                   paragraphs: [
                      "Travel Designer uses automated AI processing to interpret the information you provide, identify relevant preferences such as destinations, dates, budget, group size, pace, and interests, and generate suggested tour ideas or follow-up questions.",
                      "The expected consequence of this processing is a non-binding recommendation or proposal. The chatbot does not automatically confirm reservations, process payments, approve or deny services, or make legally binding decisions without human intervention.",
                      "Human supervision is available: you may request that a person review the recommendation, continue the conversation through WhatsApp or email, or object to automated processing by contacting us at ajmtc9@outlook.com.",
                   ],
                },
                {
                   title: "V. Data Transfers and Service Providers",
                   paragraphs: [
                      "We do not sell your personal data. We may use third-party service providers as processors or independent services needed to operate the website and Travel Designer.",
                      "OpenRouter (openrouter.ai) processes Travel Designer conversations to provide AI functionality. OpenRouter has its own data retention policy, available at: https://openrouter.ai/privacy",
                      "Laminar is used for technical and LLM observability of Travel Designer, including traces, input/output token counts, latency, errors, and technical tool-call events. This helps us debug and improve the service.",
                      "Umami is used for privacy-friendly web analytics, including visited pages, traffic sources, aggregated events, and non-invasive usage metrics. We do not intentionally send names, emails, phone numbers, free-form chat text, or unnecessary personal data to Umami events.",
                      "Some providers may be located outside Mexico, which may involve international transfers or remote processing. By using Travel Designer or submitting information through the website, you acknowledge that these providers may process data under their own terms and privacy policies, which we do not control. Where the law requires express consent for a specific transfer, we will request it before carrying it out.",
                   ],
                },
                {
                   title: "VI. ARCO Rights (Access, Rectification, Cancellation, and Opposition)",
                   paragraphs: [
                      "You have the right to: Access your personal data that we hold. Rectify data that is inaccurate or incomplete. Cancel data when you consider it is no longer necessary for the stated purposes. Oppose the processing of your data for specific purposes.",
                      "To exercise any of these rights, send an email to: ajmtc9@outlook.com with your full name, email address associated with your account, a clear description of the right you wish to exercise, and documents proving your identity.",
                      "We will respond to your request within a maximum period of 20 business days.",
                   ],
                },
                {
                   title: "VII. Limiting Use or Disclosure",
                   paragraphs: [
                      "If you wish to limit the use of your data for secondary purposes (promotions, newsletters, etc.), send an email to ajmtc9@outlook.com with \"Data Use Limitation\" in the subject line.",
                   ],
                },
                {
                   title: "VIII. Retention and Data Security",
                   paragraphs: [
                      "We keep personal data only for the time necessary to fulfill the purposes described in this notice, comply with legal obligations, resolve disputes, or maintain operational records. When data is no longer necessary, it will be blocked and then deleted or anonymized when appropriate.",
                      "We implement administrative, technical, and physical security measures to protect your personal data against damage, loss, alteration, destruction, unauthorized use, access, or processing.",
                      "Our website has an SSL (HTTPS) certificate that encrypts the transmitted information.",
                      "If a security incident significantly affects your economic or moral rights, we will notify you without undue delay through the contact information available to us and will describe the nature of the incident and the recommended measures.",
                   ],
                },
                {
                   title: "IX. Cookies and Tracking Technologies",
                   paragraphs: [
                      "We classify tracking technologies by purpose: necessary technologies for site operation and security; analytics technologies for aggregated measurement; and external service technologies used by providers that enable AI, hosting, or observability.",
                      "Our website does not use first-party advertising cookies. Umami is configured as a lightweight analytics tool focused on aggregated metrics and does not require us to send personally identifying event data.",
                      "Umami may process technical request information necessary to provide analytics, such as visited pages, referrers or traffic sources, browser/device information, and aggregated events. According to the way we use it, analytics events should not include personal data such as names, emails, phone numbers, or free-form chat content.",
                      "Other third-party services may indirectly collect technical data: web hosting servers may register IP addresses and connection data; OpenRouter processes Travel Designer conversations; and Laminar processes technical observability data for Travel Designer.",
                      "You can disable or limit cookies and tracking technologies through your browser settings, although doing so may affect some site functionality.",
                   ],
                },
                {
                   title: "X. Competent Authority and Changes to This Privacy Notice",
                   paragraphs: [
                      "If you consider that your personal data protection rights have been violated, you may contact the competent Mexican data protection authority. Following the 2025 institutional changes, the competent authority is linked to the Secretaría Anticorrupción y Buen Gobierno / Transparencia para el Pueblo, subject to the applicable regulations in force.",
                      "We reserve the right to modify this Privacy Notice at any time. Any changes will be published on this same page.",
                      "Date of last update: June 23, 2026",
                      "By providing your personal data through our website or chatbot, you acknowledge that you have read, understood, and accept the terms of this Privacy Notice.",
                   ],
                },
             ],
          },
      },
   },
   es: {
      localeSwitch: {
         label: "Cambiar idioma",
         shortLabel: "ES",
      },
      privacyConsent: {
         title: "Preferencias de privacidad",
         description:
            "Usamos tecnologías necesarias para operar el sitio. Con tu consentimiento, también usamos Umami para analítica agregada y mejorar la navegación y la conversión de Travel Designer. No enviamos nombres, correos, teléfonos ni texto libre del chat a eventos de analítica.",
         acceptAnalytics: "Aceptar analítica",
         rejectAnalytics: "Solo necesarias",
         privacyNotice: "Leer Aviso de Privacidad",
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
          privacy: "Aviso de Privacidad",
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
         budgetRange: "Presupuestos entre {min} y {max}",
         departure: "Salida desde Mérida",
         sort: "Ordenar",
         filters: "Filtros",
         resultSummary: "{count} tours",
         filtersSummary: "{count} filtros",
         searchPlaceholder: "Buscar tour o destino",
         currencyToggle: "Cambiar divisa",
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
            privateOption: "Tour privado",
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
            shareTour: "Compartir tour",
            copiedLink: "Link copiado",
            shareFailed: "No se pudo compartir",
            designShort: "Diseñar",
            designFromTour: "Diseñar a partir de este tour",
            shareTitleFallback: "Tour chipi-chipi",
            shareTextFallback: "Mira este tour de chipi-chipi",
            previousImage: "Ver imagen anterior",
            nextImage: "Ver imagen siguiente",
            modalityShared: "Compartido",
            modalityPrivate: "Privado",
            modalitySharedDescription:
               "Únete a otros viajeros. Precio fijo por persona.",
            modalityPrivateDescription:
               "Solo tu grupo. El precio por persona depende del tamaño del grupo.",
            perPerson: "por persona",
            total: "Total",
            traveler: "viajero",
            travelers: "viajeros",
            calculator: {
               title: "Calcula el precio de tu grupo",
               adults: "Adultos",
               children: "Niños",
               childPrice: "por niño",
               decrease: "Disminuir",
               increase: "Aumentar",
            },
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
         exitWarning: {
            title: "¿Salir de esta conversación?",
            subtitle: "Tu chat actual se perderá",
            message:
               "Si sales de Travel Designer ahora, la conversación y las recomendaciones generadas en esta sesión no se guardarán.",
            stay: "Quedarme aquí",
            leave: "Salir de todos modos",
            close: "Cerrar advertencia",
         },
         welcome: {
            agentName: "Chipi Designer",
            title: "Diseñador de tours tranquilos peninsular",
            description:
               "Comparte la experiencia que andas buscando para diseñar el tour juntos ",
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
            cleanChat: "Limpiar chat",
         },
         thinking: "Pensando...",
      },
      legal: {
         section: "Legal",
terms: {
             title: "Términos y Condiciones",
             description:
                "Estos términos y condiciones rigen el uso del sitio web y servicios de chipi-chipi. Por favor, léelos cuidadosamente antes de utilizar nuestra plataforma.",
             content: [
                {
                   title: "I. Información General",
                   paragraphs: [
                      "chipi-chipi es un servicio privado de tours operado por Abraham Jesús Marrufo Tabasco, una persona física dedicada a actividades turísticas en Yucatán, México.",
                      "El sitio web www.chipi-chipi.com es una plataforma informativa que muestra opciones de tours y precios, y permite a los usuarios interactuar con nuestro chatbot de IA (Travel Designer) para recibir recomendaciones personalizadas.",
                      "Al usar nuestro sitio web y servicios, aceptas estos términos y condiciones en su totalidad.",
                   ],
                },
                {
                   title: "II. Naturaleza del Servicio",
                   paragraphs: [
                      "chipi-chipi ofrece tours privados operados directamente por nosotros. NO somos un intermediario o agencia que actúe en nombre de terceros; somos el proveedor directo de los servicios turísticos que se muestran en este sitio web.",
                      "Todos los tours, servicios de transporte y experiencias relacionadas son diseñados, organizados y entregados por chipi-chipi.",
                   ],
                },
                {
                   title: "III. Servicios Ofrecidos",
                   paragraphs: [
                      "Tours Privados: Experiencias personalizadas con horarios flexibles, transporte cómodo y rutas adaptadas a las preferencias del cliente. Mínimo de 2 participantes por tour.",
                      "Servicio de Transporte: Transporte entre hoteles, aeropuertos y principales destinos en Yucatán, Campeche y Quintana Roo.",
                      "Los principales destinos incluyen: zonas arqueológicas, playas, cenotes, haciendas, tours por la ciudad y traslados a hoteles/aeropuertos.",
                   ],
                },
                {
                   title: "IV. Precios y Pagos",
                   paragraphs: [
                      "Los precios mostrados en el sitio web son reales, por persona y están fijados en dólares estadounidenses (USD). Los precios de tours privados varían según el tamaño del grupo. Los montos mostrados en otras divisas, como pesos mexicanos (MXN), son conversiones de referencia según nuestro tipo de cambio.",
                      "No se ofrecen descuentos para personas mayores u otros grupos.",
                      "Métodos de pago aceptados: Efectivo, PayPal y MercadoPago.",
                      "Para servicios de transporte, se requiere un anticipo del 10% para garantizar la reservación.",
                   ],
                },
                {
                   title: "V. Reservaciones",
                   paragraphs: [
                      "Las reservaciones se hacen exclusivamente a través de WhatsApp al +52 999 447 3364.",
                      "El sitio web no procesa pagos ni reservaciones directamente; su propósito es informativo y facilitar el contacto inicial a través del chatbot Travel Designer.",
                      "Para información detallada sobre cómo manejamos tus datos personales a través de nuestro chatbot, consulta nuestro Aviso de Privacidad.",
                   ],
                },
                {
                   title: "VI. Política de Cancelación",
                   paragraphs: [
                      "Tours: Cancelación gratuita hasta 24 horas antes del tour programado. Las cancelaciones realizadas con menos de 24 horas de anticipación no son reembolsables.",
                      "Transporte: Cancelación gratuita hasta 24 horas antes del servicio programado. Las cancelaciones realizadas con menos de 24 horas de anticipación no son reembolsables.",
                      "Para cancelar o modificar una reservación, contáctanos vía WhatsApp al +52 999 447 3364.",
                   ],
                },
                {
                   title: "VII. Responsabilidades del Usuario",
                   paragraphs: [
                      "Los usuarios deben estar listos en el punto de encuentro acordado a la hora programada.",
                      "Los usuarios son responsables de sus pertenencias personales durante el tour.",
                      "Los menores deben estar acompañados por un padre o tutor legal en todo momento.",
                   ],
                },
                {
                   title: "VIII. Limitación de Responsabilidad",
                   paragraphs: [
                      "chipi-chipi no es responsable de retrasos, cambios o cancelaciones causados por eventos de fuerza mayor incluyendo pero no limitados a: condiciones climáticas extremas, desastres naturales, cierre de carreteras, acciones gubernamentales, o cualquier otra circunstancia fuera de nuestro control.",
                      "En caso de cambios por fuerza mayor, ofreceremos fechas o rutas alternativas sin costo adicional.",
                      "chipi-chipi no es responsable por lesiones personales, daños a la propiedad o pérdidas incurridas durante el tour que no sean causados directamente por nuestra negligencia.",
                   ],
                },
                {
                   title: "IX. Fotografía y Derechos de Imagen",
                   paragraphs: [
                      "Durante los tours, se pueden tomar fotografías y videos con fines promocionales y de marketing.",
                      "Los clientes que no deseen aparecer en materiales promocionales deben notificar al guía antes de que comience el tour.",
                      "chipi-chipi puede usar estos materiales en su sitio web, redes sociales y materiales de marketing sin compensación adicional.",
                   ],
                },
                {
                   title: "X. Enlaces a Terceros",
                   paragraphs: [
                      "Nuestro sitio web puede contener enlaces a plataformas de redes sociales (Facebook y otras). No somos responsables de las prácticas de privacidad o el contenido de estas plataformas externas.",
                      "Se recomienda a los usuarios revisar los términos y políticas de privacidad de cualquier servicio de terceros al que accedan a través de nuestro sitio web.",
                   ],
                },
                {
                   title: "XI. Chatbot Travel Designer",
                   paragraphs: [
                      "Nuestro Travel Designer es un chatbot impulsado por IA que te ayuda a crear propuestas de tour personalizadas. Para contactarte con recomendaciones, este chatbot puede solicitar tu nombre, correo electrónico, número de teléfono, preferencias de viaje y notas adicionales que decidas compartir.",
                      "El chatbot usa procesamiento automatizado de IA mediante OpenRouter (openrouter.ai). Su lógica consiste en analizar la información que proporcionas, compararla con el contexto disponible de tours y destinos, y generar rutas sugeridas o preguntas de seguimiento. Estos resultados son recomendaciones y no crean una reservación, obligación de pago ni decisión final sin confirmación humana.",
                      "Travel Designer utiliza herramientas de observabilidad como Laminar para detectar errores, medir latencia, revisar trazas técnicas y mejorar la calidad del servicio. Puedes solicitar revisión humana u oponerte al procesamiento automatizado mediante los canales indicados en el Aviso de Privacidad.",
                      "Evita compartir información sensible o datos personales innecesarios en el chatbot. Las recomendaciones generadas por IA pueden ocasionalmente ser inexactas o inesperadas, así que verifica todas las recomendaciones antes de tomar decisiones.",
                   ],
                },
                {
                   title: "XII. Cambios a los Términos",
                   paragraphs: [
                      "chipi-chipi se reserva el derecho de modificar estos términos y condiciones en cualquier momento sin previo aviso.",
                      "Los cambios entrarán en vigor inmediatamente tras su publicación en este sitio web.",
                   ],
                },
                {
                   title: "XIII. Ley Aplicable y Jurisdicción",
                   paragraphs: [
                      "Estos términos se rigen por las leyes de los Estados Unidos Mexicanos.",
                      "Cualquier disputa derivada del uso de este sitio web o nuestros servicios estará sujeta a la jurisdicción de los tribunales de Yucatán, México.",
                   ],
                },
                {
                   title: "XIV. Contacto",
                   paragraphs: [
                      "Para reservaciones e inquiries, contáctanos vía WhatsApp: +52 999 447 3364.",
                      "Para asuntos relacionados con tus datos personales y privacidad, consulta nuestro Aviso de Privacidad.",
                   ],
                },
             ],
          },
privacy: {
             title: "Aviso de Privacidad",
             description:
                "Este aviso de privacidad describe cómo chipi-chipi recopila, usa y protege sus datos personales de acuerdo con la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP) de México.",
             content: [
                {
                   title: "Aviso de Privacidad Simplificado",
                   paragraphs: [
                      "Responsable: Abraham Jesús Marrufo Tabasco, con domicilio en C 17 C 10 y 14, sin número, Río Lagartos, Yucatán, CP 97720, México.",
                      "Datos tratados: datos de contacto, preferencias de viaje, datos de conversación de Travel Designer y observabilidad técnica, eventos de analítica web e información de conexión/dispositivo. No solicitamos intencionalmente datos personales sensibles.",
                      "Finalidades principales: proporcionar información turística, elaborar propuestas personalizadas de tour, contactarle, operar Travel Designer, detectar errores, medir rendimiento y entender el uso agregado del sitio. Las finalidades opcionales que requieren su consentimiento incluyen comunicaciones promocionales y analítica no esencial cuando aplique.",
                      "Puede limitar el uso o divulgación y ejercer sus derechos ARCO escribiendo a: ajmtc9@outlook.com. Este aviso simplificado se complementa con el Aviso de Privacidad integral que aparece a continuación.",
                   ],
                },
                {
                   title: "I. Datos del Responsable",
                   paragraphs: [
                      "El responsable del tratamiento de sus datos personales es: Abraham Jesús Marrufo Tabasco, con domicilio en C 17 C 10 y 14, sin número, Río Lagartos, Yucatán, CP 97720, México.",
                      "Correo electrónico: ajmtc9@outlook.com | Teléfono: (999) 417-6764",
                   ],
                },
                {
                   title: "II. Datos Personales que Recopilamos",
                   paragraphs: [
                      "A través de nuestro sitio web y del Travel Designer (chatbot de IA), podemos recopilar los siguientes datos personales cuando usted decide proporcionarlos: nombre completo, correo electrónico, número de teléfono, preferencias de viaje, destinos solicitados, fechas, tamaño del grupo, presupuesto y notas adicionales relacionadas con su solicitud de tour.",
                      "Para observabilidad técnica y mejora del servicio, también podemos procesar trazas de conversación del Travel Designer, tokens de entrada y salida, latencia, errores, llamadas a herramientas o eventos técnicos del agente, y eventos agregados de uso del sitio web.",
                      "NO recopilamos intencionalmente datos personales sensibles como: información financiera, datos médicos, datos biométricos, origen étnico, creencias religiosas, afiliación política, orientación sexual o afiliación sindical. Por favor, no proporcione información sensible ni datos personales innecesarios a través del chatbot o interacciones relacionadas con analítica.",
                   ],
                },
                {
                   title: "III. Finalidad del Tratamiento de Datos",
                   paragraphs: [
                      "Finalidades que no requieren consentimiento separado por ser necesarias para prestar el servicio solicitado: responder a su solicitud, elaborar una propuesta personalizada de tour, contactarle sobre esa solicitud, operar el sitio web y Travel Designer, mantener la seguridad, prevenir abuso, detectar errores técnicos, medir latencia y rendimiento, y conservar evidencia de solicitudes cuando sea necesario.",
                      "Finalidades que pueden requerir consentimiento o que usted puede limitar: enviar comunicaciones promocionales, boletines o contenido de marketing; y usar analítica o tecnologías de rastreo no esenciales cuando procesen datos personales más allá de lo estrictamente necesario.",
                      "Finalidades de analítica: Medir páginas visitadas, fuentes de tráfico, eventos agregados y métricas de uso no invasivas mediante Umami para mejorar la navegación, el contenido y la conversión hacia contacto o diseño de tours. No enviamos intencionalmente nombres, correos, teléfonos, texto libre del chat ni datos personales innecesarios a eventos de Umami.",
                      "No usamos sus datos para finalidades no relacionadas o análogas sin proporcionar el aviso legalmente requerido u obtener consentimiento cuando aplique.",
                   ],
                },
                {
                   title: "IV. IA y Procesamiento Automatizado",
                   paragraphs: [
                      "Travel Designer usa procesamiento automatizado de IA para interpretar la información que usted proporciona, identificar preferencias relevantes como destinos, fechas, presupuesto, tamaño del grupo, ritmo e intereses, y generar ideas de tours o preguntas de seguimiento.",
                      "La consecuencia prevista de este procesamiento es una recomendación o propuesta no vinculante. El chatbot no confirma reservaciones automáticamente, no procesa pagos, no aprueba ni rechaza servicios, ni toma decisiones jurídicamente vinculantes sin intervención humana.",
                      "Existe supervisión humana disponible: usted puede solicitar que una persona revise la recomendación, continuar la conversación por WhatsApp o correo electrónico, u oponerse al procesamiento automatizado escribiendo a ajmtc9@outlook.com.",
                   ],
                },
                {
                   title: "V. Transferencias de Datos y Proveedores",
                   paragraphs: [
                      "No vendemos sus datos personales. Podemos utilizar proveedores externos como encargados del tratamiento o servicios independientes necesarios para operar el sitio web y Travel Designer.",
                      "OpenRouter (openrouter.ai) procesa las conversaciones de Travel Designer para proporcionar funcionalidad de IA. OpenRouter tiene su propia política de retención de datos, disponible en: https://openrouter.ai/privacy",
                      "Laminar se utiliza para observabilidad técnica y de LLM en Travel Designer, incluyendo trazas, conteo de tokens de entrada/salida, latencia, errores y eventos técnicos de llamadas a herramientas. Esto nos ayuda a depurar y mejorar el servicio.",
                      "Umami se utiliza para analítica web con enfoque de privacidad, incluyendo páginas visitadas, fuentes de tráfico, eventos agregados y métricas de uso no invasivas. No enviamos intencionalmente nombres, correos, teléfonos, texto libre del chat ni datos personales innecesarios a eventos de Umami.",
                      "Algunos proveedores pueden encontrarse fuera de México, lo que puede implicar transferencias internacionales o procesamiento remoto. Al usar Travel Designer o enviar información por el sitio, usted reconoce que estos proveedores pueden procesar datos bajo sus propios términos y políticas de privacidad, las cuales no controlamos. Cuando la ley exija consentimiento expreso para una transferencia específica, lo solicitaremos antes de realizarla.",
                   ],
                },
                {
                   title: "VI. Derechos ARCO (Acceso, Rectificación, Cancelación y Oposición)",
                   paragraphs: [
                      "Usted tiene derecho a: Acceder a sus datos personales que poseemos. Rectificar datos que sean inexactos o incompletos. Cancelar datos cuando considere que ya no son necesarios para las finalidades descritas. Oponerse al tratamiento de sus datos para finalidades específicas.",
                      "Para ejercer cualquiera de estos derechos, envíe un correo electrónico a: ajmtc9@outlook.com con su nombre completo, correo electrónico asociado a su cuenta, descripción clara del derecho que desea ejercer y documentos que acrediten su identidad.",
                      "Responderemos a su solicitud en un plazo máximo de 20 días hábiles.",
                   ],
                },
                {
                   title: "VII. Limitación del Uso o Divulgación",
                   paragraphs: [
                      "Si desea limitar el uso de sus datos para finalidades secundarias (promociones, boletines, etc.), envíe un correo a ajmtc9@outlook.com indicando \"Limitación de Uso de Datos\" en el asunto.",
                   ],
                },
                {
                   title: "VIII. Conservación y Seguridad de los Datos",
                   paragraphs: [
                      "Conservamos los datos personales únicamente durante el tiempo necesario para cumplir las finalidades descritas en este aviso, cumplir obligaciones legales, resolver controversias o mantener registros operativos. Cuando los datos ya no sean necesarios, serán bloqueados y posteriormente eliminados o anonimizados cuando corresponda.",
                      "Implementamos medidas de seguridad administrativas, técnicas y físicas para proteger sus datos personales contra daño, pérdida, alteración, destrucción, uso, acceso o tratamiento no autorizado.",
                      "Nuestro sitio web cuenta con certificado SSL (HTTPS) que encripta la información transmitida.",
                      "Si ocurre un incidente de seguridad que afecte significativamente sus derechos patrimoniales o morales, le notificaremos sin dilación indebida mediante los datos de contacto disponibles y describiremos la naturaleza del incidente y las medidas recomendadas.",
                   ],
                },
                {
                   title: "IX. Cookies y Tecnologías de Rastreo",
                   paragraphs: [
                      "Clasificamos las tecnologías de rastreo por finalidad: tecnologías necesarias para operación y seguridad del sitio; tecnologías analíticas para medición agregada; y tecnologías de servicios externos usados por proveedores que habilitan IA, alojamiento u observabilidad.",
                      "Nuestro sitio web no utiliza cookies propias de publicidad. Umami está configurado como una herramienta ligera de analítica enfocada en métricas agregadas y no requiere que enviemos datos personales identificables en los eventos.",
                      "Umami puede procesar información técnica necesaria para proporcionar analítica, como páginas visitadas, referentes o fuentes de tráfico, información de navegador/dispositivo y eventos agregados. Según la forma en que lo usamos, los eventos de analítica no deben incluir datos personales como nombres, correos, teléfonos ni contenido libre del chat.",
                      "Otros servicios de terceros pueden recopilar datos técnicos de manera indirecta: los servidores de alojamiento web pueden registrar direcciones IP y datos de conexión; OpenRouter procesa conversaciones de Travel Designer; y Laminar procesa datos de observabilidad técnica de Travel Designer.",
                      "Puede deshabilitar o limitar cookies y tecnologías de rastreo desde la configuración de su navegador, aunque hacerlo podría afectar algunas funcionalidades del sitio.",
                   ],
                },
                {
                   title: "X. Autoridad Competente y Cambios a Este Aviso de Privacidad",
                   paragraphs: [
                      "Si considera que sus derechos de protección de datos personales han sido vulnerados, puede acudir ante la autoridad mexicana competente en protección de datos personales. Tras los cambios institucionales de 2025, la autoridad competente está vinculada a la Secretaría Anticorrupción y Buen Gobierno / Transparencia para el Pueblo, sujeto a la normativa aplicable vigente.",
                      "Nos reservamos el derecho de modificar el presente Aviso de Privacidad en cualquier momento. Los cambios serán publicados en esta misma página.",
                      "Fecha de última actualización: 23 de junio de 2026",
                      "Al proporcionar sus datos personales a través de nuestro sitio web o chatbot, usted manifiesta haber leído, entendido y aceptado los términos del presente Aviso de Privacidad.",
                   ],
                },
             ],
          },
      },
   },
} as const;

export type Dictionary = (typeof messages)[Locale];

export function getDictionary(locale: Locale): Dictionary {
   return messages[locale];
}
