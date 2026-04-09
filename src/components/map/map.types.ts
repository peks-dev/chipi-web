export type DestinationType =
   | "cenote"
   | "playa"
   | "zona_arqueologica"
   | "ciudad_colonial"
   | "naturaleza"
   | "hacienda"
   | "museo"
   | "pueblo_magico";

export interface Destination {
   id: string;
   nombre: string;
   tipo: DestinationType;
   cluster_geografico: string;
   rol_en_tour: string;
   exp_categorias: string[];
   exp_energia: string;
   exp_nivel_intensidad: number;
   exp_nivel_exclusividad: number;
   exp_nivel_afluencia: number;
   exp_ritmo_recomendado: string;
   op_duracion_horas: number;
   op_mejor_momento_dia: string;
   op_sensibilidad_clima: string;
   op_requiere_reserva: boolean;
   log_distancia_merida_km: number;
   log_traslado_merida_min: number;
   log_tiempo_visita_horas: number;
   cur_narrativa: string;
   cur_narrativa_en?: string | null;
   cur_diferencial: string;
   cur_diferencial_en?: string | null;
   cur_recomendaciones_guia: string;
   cur_recomendaciones_guia_en?: string | null;
   compat_combina_con: string[];
   compat_no_combinar: string[];
   image_url: string[] | null;
   lat: number;
   lng: number;
}
