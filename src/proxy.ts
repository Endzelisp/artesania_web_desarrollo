import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import type { Database } from './lib/supabase';

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient<Database>(
    process.env.SUPABASE_URL ?? '',
    process.env.SUPABASE_PUBLISHABLE_KEY ?? '',
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet, headers) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
          Object.entries(headers).forEach(([key, value]) => response.headers.set(key, value));
        },
      },
    }
  );

  const { data, error } = await supabase.auth.getUser();
  const adminEmail = (process.env.ADMIN_EMAIL ?? '').trim().toLowerCase();
  const isAdmin = !error && !!data.user && (data.user.email ?? '').toLowerCase() === adminEmail;

  const { pathname } = request.nextUrl;

  if (pathname.startsWith('/admin') && !isAdmin && request.method === 'GET') {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  if (pathname === '/login' && isAdmin) {
    return NextResponse.redirect(new URL('/admin', request.url));
  }

  return response;
}

export const config = {
  matcher: ['/admin/:path*', '/login'],
};
