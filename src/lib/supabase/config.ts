// Supabase retira las claves "anon" a inicios de 2027. El nombre viejo se sigue
// leyendo para no dejar sin conexión a los entornos que aún no lo cambian.
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;

export const SUPABASE_PUBLISHABLE_KEY =
   process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
   process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
