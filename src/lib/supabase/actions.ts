import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createServerClient } from './server';

/**
 * Server Actions para autenticación
 * 
 * Estas actions se usan en Server Actions de Next.js para manejar
 * operaciones de autenticación como sign in, sign up, sign out, etc.
 * 
 * Ejemplo de uso:
 * ```typescript
 * // app/actions.ts
 * 'use server';
 * import { signInWithEmail } from '@/lib/supabase/actions';
 * 
 * export async function login(formData: FormData) {
 *   await signInWithEmail(formData.get('email'), formData.get('password'));
 * }
 * ```
 */

/**
 * Iniciar sesión con email y password
 */
export async function signInWithEmail(email: string, password: string) {
  const supabase = await createServerClient();

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath('/', 'layout');
}

/**
 * Registrarse con email y password
 */
export async function signUpWithEmail(email: string, password: string) {
  const supabase = await createServerClient();

  const { error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath('/', 'layout');
}

/**
 * Cerrar sesión
 */
export async function signOut() {
  const supabase = await createServerClient();

  const { error } = await supabase.auth.signOut();

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath('/', 'layout');
  redirect('/login');
}

/**
 * Obtener la sesión actual del usuario
 */
export async function getSession() {
  const supabase = await createServerClient();

  const { data: { session }, error } = await supabase.auth.getSession();

  if (error) {
    throw new Error(error.message);
  }

  return session;
}

/**
 * Obtener el usuario actual
 */
export async function getUser() {
  const supabase = await createServerClient();

  const { data: { user }, error } = await supabase.auth.getUser();

  if (error) {
    throw new Error(error.message);
  }

  return user;
}

/**
 * Verificar si el usuario está autenticado
 */
export async function requireAuth() {
  const user = await getUser();

  if (!user) {
    redirect('/login');
  }

  return user;
}