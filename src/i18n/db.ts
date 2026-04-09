import type { Locale } from "./config";

const destinationTypeLabels = {
   cenote: { en: "Cenote", es: "Cenote" },
   playa: { en: "Beach", es: "Playa" },
   zona_arqueologica: { en: "Archaeological Site", es: "Zona Arqueológica" },
   ciudad_colonial: { en: "Colonial City", es: "Ciudad Colonial" },
   naturaleza: { en: "Nature", es: "Naturaleza" },
   hacienda: { en: "Hacienda", es: "Hacienda" },
   museo: { en: "Museum", es: "Museo" },
   pueblo_magico: { en: "Magical Town", es: "Pueblo Mágico" },
} as const;

const categoryLabels = {
   artesanal: { en: "Artisanal", es: "Artesanal" },
   aventura: { en: "Adventure", es: "Aventura" },
   cultural: { en: "Cultural", es: "Cultural" },
   ecoturismo: { en: "Ecotourism", es: "Ecoturismo" },
   espiritual: { en: "Spiritual", es: "Espiritual" },
   familiar: { en: "Family-friendly", es: "Familiar" },
   fotografica: { en: "Photography", es: "Fotográfica" },
   gastronomica: { en: "Food", es: "Gastronómica" },
   historia: { en: "History", es: "Historia" },
   naturaleza: { en: "Nature", es: "Naturaleza" },
   relax_profundo: { en: "Deep relaxation", es: "Relax profundo" },
   romantica: { en: "Romantic", es: "Romántica" },
} as const;

const energyLabels = {
   contemplativa: { en: "contemplative", es: "contemplativa" },
   exploratoria: { en: "exploratory", es: "exploratoria" },
   intensa: { en: "intense", es: "intensa" },
   social: { en: "social", es: "social" },
} as const;

const rhythmLabels = {
   flexible: { en: "flexible", es: "flexible" },
   lento: { en: "slow", es: "lento" },
   moderado: { en: "moderate", es: "moderado" },
   intenso: { en: "intense", es: "intenso" },
} as const;

const dayMomentLabels = {
   manana: { en: "morning", es: "mañana" },
   medio_dia: { en: "midday", es: "medio día" },
   tarde: { en: "afternoon", es: "tarde" },
} as const;

const climateLabels = {
   alta: { en: "high", es: "alta" },
   media: { en: "medium", es: "media" },
   baja: { en: "low", es: "baja" },
} as const;

const clusterLabels = {
   zona_norte: { en: "North Zone", es: "Zona Norte" },
   zona_poniente: { en: "West Zone", es: "Zona Poniente" },
   zona_sur: { en: "South Zone", es: "Zona Sur" },
   zona_sur_lejano: { en: "Far South Zone", es: "Zona Sur Lejano" },
   zona_oriente: { en: "East Zone", es: "Zona Oriente" },
   zona_oriente_lejano: { en: "Far East Zone", es: "Zona Oriente Lejano" },
} as const;

const experienceLabels = {
   "Arqueología / Cultura": { en: "Archaeology / Culture", es: "Arqueología / Cultura" },
   "Arqueología / Historia": { en: "Archaeology / History", es: "Arqueología / Historia" },
   "Aventura / Acuática": { en: "Adventure / Water", es: "Aventura / Acuática" },
   "Cultura / Historia": { en: "Culture / History", es: "Cultura / Historia" },
   "Cultura / Naturaleza": { en: "Culture / Nature", es: "Cultura / Naturaleza" },
   "Cultural / Playa": { en: "Culture / Beach", es: "Cultural / Playa" },
   "Ecoturismo / Naturaleza": { en: "Ecotourism / Nature", es: "Ecoturismo / Naturaleza" },
   "Fotografía / Paisaje": { en: "Photography / Landscape", es: "Fotografía / Paisaje" },
   "Playa / Naturaleza": { en: "Beach / Nature", es: "Playa / Naturaleza" },
   "Playa / Relax": { en: "Beach / Relax", es: "Playa / Relax" },
} as const;

const tourListItems = {
   "Baño Maya con barro": { en: "Maya mud bath", es: "Baño Maya con barro" },
   Bici: { en: "Bike", es: "Bici" },
   "Ceremonia maya": { en: "Maya ceremony", es: "Ceremonia maya" },
   "Chalecos salvavidas": { en: "Life jackets", es: "Chalecos salvavidas" },
   Comida: { en: "Food", es: "Comida" },
   "Comida (Filete de pescado o pollo al gusto)": {
      en: "Meal (fish fillet or chicken, your choice)",
      es: "Comida (Filete de pescado o pollo al gusto)",
   },
   "Comida (Menú variado)": { en: "Meal (varied menu)", es: "Comida (Menú variado)" },
   "Comida típica a la carta": { en: "Typical à la carte meal", es: "Comida típica a la carta" },
   "Comida yucateca": { en: "Yucatecan meal", es: "Comida yucateca" },
   "Degustación de cacao": { en: "Cacao tasting", es: "Degustación de cacao" },
   "Entrada a Las Coloradas": { en: "Admission to Las Coloradas", es: "Entrada a Las Coloradas" },
   "Entrada al cenote": { en: "Cenote admission", es: "Entrada al cenote" },
   "Entrada Al Cenote": { en: "Cenote admission", es: "Entrada Al Cenote" },
   "Entrada al cenote Ik Kil": { en: "Ik Kil cenote admission", es: "Entrada al cenote Ik Kil" },
   "Entrada al cenote Pebá": { en: "Pebá cenote admission", es: "Entrada al cenote Pebá" },
   "Entrada al museo Choco Story": { en: "Choco Story museum admission", es: "Entrada al museo Choco Story" },
   "Entradas a los cenotes": { en: "Cenote admissions", es: "Entradas a los cenotes" },
   "Guía certificado": { en: "Certified guide", es: "Guía certificado" },
   Kayak: { en: "Kayak", es: "Kayak" },
   "Nevera con hielo en todas las camionetas": {
      en: "Cooler with ice in every van",
      es: "Nevera con hielo en todas las camionetas",
   },
   "Paseo por Izamal": { en: "Walk through Izamal", es: "Paseo por Izamal" },
   "Paseo por Valladolid": { en: "Walk through Valladolid", es: "Paseo por Valladolid" },
   "Recorrido en Lancha": { en: "Boat ride", es: "Recorrido en Lancha" },
   "Recorrido en lancha a Isla Columpios": {
      en: "Boat ride to Isla Columpios",
      es: "Recorrido en lancha a Isla Columpios",
   },
   "Tiempo libre en Progreso": { en: "Free time in Progreso", es: "Tiempo libre en Progreso" },
   Transbordo: { en: "Transfer", es: "Transbordo" },
   Transportación: { en: "Transportation", es: "Transportación" },
   "Transporte cómodo con aire acondicionado": {
      en: "Comfortable air-conditioned transportation",
      es: "Transporte cómodo con aire acondicionado",
   },
   "Transporte ida y vuelta desde Mérida": {
      en: "Round-trip transportation from Mérida",
      es: "Transporte ida y vuelta desde Mérida",
   },
   "Truck o bicicleta": { en: "Truck or bicycle", es: "Truck o bicicleta" },
   "Uso de instalaciones": { en: "Use of facilities", es: "Uso de instalaciones" },
   "Uso de instalaciones en el restaurante (terraza, piscina y regaderas)": {
      en: "Use of restaurant facilities (terrace, pool, and showers)",
      es: "Uso de instalaciones en el restaurante (terraza, piscina y regaderas)",
   },
   "Visita a El Corchito (reserva ecológica)": {
      en: "Visit to El Corchito (ecological reserve)",
      es: "Visita a El Corchito (reserva ecológica)",
   },
   "Visita a Hacienda Yaxcopoil": { en: "Visit to Hacienda Yaxcopoil", es: "Visita a Hacienda Yaxcopoil" },
   "Visita a lagunas rosadas de Telchac": {
      en: "Visit to Telchac's pink lagoons",
      es: "Visita a lagunas rosadas de Telchac",
   },
   "Visita guiada a Chichén Itzá": { en: "Guided visit to Chichén Itzá", es: "Visita guiada a Chichén Itzá" },
   "Visita guiada a Ek Balam": { en: "Guided visit to Ek Balam", es: "Visita guiada a Ek Balam" },
   "Visita guiada a Motul": { en: "Guided visit to Motul", es: "Visita guiada a Motul" },
   "Visita guiada a Uxmal": { en: "Guided visit to Uxmal", es: "Visita guiada a Uxmal" },
   "Visita guiada a Uxmal y Kabah": {
      en: "Guided visit to Uxmal and Kabah",
      es: "Visita guiada a Uxmal y Kabah",
   },
   Bebidas: { en: "Drinks", es: "Bebidas" },
   "Bebidas en la comida": { en: "Drinks with the meal", es: "Bebidas en la comida" },
   "Entrada a Chichén Itzá": { en: "Admission to Chichén Itzá", es: "Entrada a Chichén Itzá" },
   "Entrada a Ek Balam": { en: "Admission to Ek Balam", es: "Entrada a Ek Balam" },
   "Entrada a El Corchito": { en: "Admission to El Corchito", es: "Entrada a El Corchito" },
   "Entradas a zonas arqueológicas": {
      en: "Admissions to archaeological sites",
      es: "Entradas a zonas arqueológicas",
   },
   Propinas: { en: "Tips", es: "Propinas" },
   Souvenirs: { en: "Souvenirs", es: "Souvenirs" },
} as const;

function translateFromRecord(
   record: Record<string, { en: string; es: string }>,
   value: string,
   locale: Locale,
) {
   return record[value]?.[locale] ?? value.replace(/_/g, " ");
}

export function translateDestinationType(value: string, locale: Locale) {
   return translateFromRecord(destinationTypeLabels, value, locale);
}

export function translateCategory(value: string, locale: Locale) {
   return translateFromRecord(categoryLabels, value, locale);
}

export function translateEnergy(value: string, locale: Locale) {
   return translateFromRecord(energyLabels, value, locale);
}

export function translateRhythm(value: string, locale: Locale) {
   return translateFromRecord(rhythmLabels, value, locale);
}

export function translateDayMoment(value: string, locale: Locale) {
   return translateFromRecord(dayMomentLabels, value, locale);
}

export function translateClimate(value: string, locale: Locale) {
   return translateFromRecord(climateLabels, value, locale);
}

export function translateClusterLabel(value: string, locale: Locale) {
   return translateFromRecord(clusterLabels, value, locale);
}

export function translateExperience(value: string, locale: Locale) {
   return translateFromRecord(experienceLabels, value, locale);
}

export function translateTourListItem(value: string, locale: Locale) {
   return translateFromRecord(tourListItems, value, locale);
}
