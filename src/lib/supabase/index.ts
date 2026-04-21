/**
 * Supabase Configuration
 * 
 * Este archivo exporta todas las utilidades de Supabase para facilitar su uso
 * en toda la aplicación.
 * 
 * Uso básico:
 * ```typescript
 * // Para Client Components
 * import { createBrowserClient } from '@/lib/supabase';
 * 
 * // Para Server Components
 * import { createServerClient } from '@/lib/supabase';
 * 
 * // Para Server Actions
 * import { signInWithEmail, signOut, getUser } from '@/lib/supabase';
 * 
 * // Para Middleware
 * import { supabaseMiddleware } from '@/lib/supabase';
 * ```
 */

// Cliente para navegador (Client Components)
export { createBrowserClient } from './client';

// Cliente para servidor (Server Components, API Routes, Server Actions)
export { createServerClient } from './server';

// Middleware de autenticación
// NOTE: supabaseMiddleware and authMiddleware were removed - they were never used
// and middleware.ts was deleted in f3d72de

// Server Actions para autenticación
export {
  signInWithEmail,
  signUpWithEmail,
  signOut,
  getSession,
  getUser,
  requireAuth,
} from './actions';

// Tipos de Supabase
export type { User, Session, AuthError } from '@supabase/supabase-js';