import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request: { headers: request.headers } });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const protectedRoute = request.nextUrl.pathname.startsWith('/app');
  if (!url || !key) {
    return protectedRoute ? NextResponse.redirect(new URL('/login', request.url)) : response;
  }

  const supabase = createServerClient(url, key, {
    cookies: {
      get(name: string) { return request.cookies.get(name)?.value; },
      set(name: string, value: string, options: CookieOptions) {
        request.cookies.set({ name, value, ...options });
        response = NextResponse.next({ request: { headers: request.headers } });
        response.cookies.set({ name, value, ...options });
      },
      remove(name: string, options: CookieOptions) {
        request.cookies.set({ name, value: '', ...options });
        response = NextResponse.next({ request: { headers: request.headers } });
        response.cookies.set({ name, value: '', ...options });
      },
    },
  });
  const { data, error } = await supabase.auth.getClaims();
  const authenticated = !error && Boolean(data?.claims.sub);
  const authRoute = ['/login', '/register', '/forgot-password'].includes(request.nextUrl.pathname);
  if (protectedRoute && !authenticated) return NextResponse.redirect(new URL('/login', request.url));
  if (authRoute && authenticated) return NextResponse.redirect(new URL('/app', request.url));
  return response;
}

export const config = { matcher: ['/app/:path*', '/login', '/register', '/forgot-password'] };
