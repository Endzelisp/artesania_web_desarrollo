'use server';

import { redirect } from 'next/navigation';
import { createAdminClient, getAdminEmail } from '../../lib/auth';

export type LoginState = { ok: boolean };

export async function login(_prevState: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get('email') ?? '').trim();
  const password = String(formData.get('password') ?? '');

  try {
    const supabase = await createAdminClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      return { ok: false };
    }

    const { data, error: userError } = await supabase.auth.getUser();
    if (userError || !data.user || (data.user.email ?? '').toLowerCase() !== getAdminEmail()) {
      await supabase.auth.signOut();
      return { ok: false };
    }
  } catch {
    return { ok: false };
  }

  redirect('/admin');
}

export async function logout(): Promise<void> {
  const supabase = await createAdminClient();
  await supabase.auth.signOut();
  redirect('/');
}
