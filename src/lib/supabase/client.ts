import { createBrowserClient as createBrowserClientFn } from '@supabase/ssr';
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from './config';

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
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
  );
}