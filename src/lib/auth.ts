import 'server-only';

import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import type { Database } from './supabase';

export const ADMIN_SESSION_REQUIRED =
  'Tu sesión ha caducado. Inicia sesión de nuevo para continuar.';

export function getAdminEmail(): string {
  return (process.env.ADMIN_EMAIL ?? '').trim().toLowerCase();
}

export async function createAdminClient() {
  const cookieStore = await cookies();

  return createServerClient<Database>(
    process.env.SUPABASE_URL ?? '',
    process.env.SUPABASE_PUBLISHABLE_KEY ?? '',
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Server Components cannot write cookies; the proxy refreshes sessions.
          }
        },
      },
    }
  );
}

export async function isAdmin(): Promise<boolean> {
  try {
    const supabase = await createAdminClient();
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) return false;
    return (data.user.email ?? '').toLowerCase() === getAdminEmail();
  } catch {
    return false;
  }
}
