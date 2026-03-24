import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

/**
 * Middleware de autenticación de Supabase
 * 
 * Este middleware:
 * 1. Refresca automáticamente los tokens de sesión
 * 2. Redirige a usuarios no autenticados a /login
 * 3. Protege rutas que requieren autenticación
 * 
 * Rutas protegidas: cualquier ruta que empiece con /dashboard
 * 
 * Para usar este middleware, importa y llama a la función en tu middleware.ts:
 * ```typescript
 * import { supabaseMiddleware } from '@/lib/supabase/middleware';
 * 
 * export async function middleware(request: NextRequest) {
 *   return supabaseMiddleware(request);
 * }
 * ```
 */
export async function supabaseMiddleware(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet: Array<{ name: string; value: string; options?: CookieOptions }>) {
          // Agregar las cookies a la request
          cookiesToSet.forEach(({ name, value, options }) => {
            request.cookies.set(name, value);
          });
          
          // Actualizar la response con las nuevas cookies
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          });
          
          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  // Refrescar sesión si es necesario
  await supabase.auth.getUser();

  // Obtener el usuario actual
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Proteger rutas que requieren autenticación
  // Cambia '/dashboard' por las rutas que quieras proteger
  if (!user && request.nextUrl.pathname.startsWith('/dashboard')) {
    const url = request.nextUrl.clone();
    url.pathname = '/login';
    url.searchParams.set('redirect', request.nextUrl.pathname);
    return NextResponse.redirect(url);
  }

  return response;
}

/**
 * Función helper para verificar autenticación en el middleware
 * 
 * Uso:
 * ```typescript
 * import { authMiddleware } from '@/lib/supabase/middleware';
 * 
 * export async function middleware(request: NextRequest) {
 *   return authMiddleware(request, ['/dashboard', '/admin']);
 * }
 * ```
 */
export function authMiddleware(
  request: NextRequest,
  protectedRoutes: string[] = []
) {
  return async (request: NextRequest) => {
    const { pathname } = request.nextUrl;
    const isProtectedRoute = protectedRoutes.some((route) => 
      pathname.startsWith(route)
    );

    if (!isProtectedRoute) {
      return NextResponse.next();
    }

    return supabaseMiddleware(request);
  };
}