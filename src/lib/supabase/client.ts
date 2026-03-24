import { createBrowserClient as createBrowserClientFn } from '@supabase/ssr';

/**
 * Cliente de Supabase para el navegador (Client Components)
 * 
 * Este cliente se usa en componentes que se ejecutan en el navegador.
 * Maneja automáticamente la persistencia de sesión y el refresco de tokens.
 * 
 * Uso en componentes de cliente:
 * ```typescript
 * 'use client';
 * import { createBrowserClient } from '@/lib/supabase/client';
 * 
 * const supabase = createBrowserClient();
 * ```
 */
export function createBrowserClient() {
  return createBrowserClientFn(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}