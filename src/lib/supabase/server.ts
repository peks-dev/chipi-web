import { createServerClient as createServerClientFn, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from './config';

/**
 * Cliente de Supabase para Server Components
 * 
 * Este cliente se usa en componentes del servidor (Server Components),
 * API Routes, y Server Actions.
 * 
 * Uso en Server Components:
 * ```typescript
 * import { createServerClient } from '@/lib/supabase/server';
 * 
 * export default async function Page() {
 *   const supabase = await createServerClient();
 *   const { data: { user } } = await supabase.auth.getUser();
 * }
 * ```
 */
export async function createServerClient() {
  const cookieStore = await cookies();

  return createServerClientFn(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet: Array<{ name: string; value: string; options?: CookieOptions }>) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options);
            });
          } catch {
            // El método set() puede fallar si se llama desde un Server Component
            // durante una navegación por defecto. Esto es normal.
          }
        },
      },
    }
  );
}