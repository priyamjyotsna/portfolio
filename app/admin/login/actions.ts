'use server';

import { redirect } from 'next/navigation';
import { checkPassword, setSessionCookie } from '@/lib/auth';

export type LoginState = { error?: string };

export async function loginAction(
  _prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  const password = String(formData.get('password') || '');
  const from = String(formData.get('from') || '/admin');

  if (!password || !checkPassword(password)) {
    return { error: 'Incorrect password.' };
  }

  await setSessionCookie();
  redirect(from.startsWith('/admin') ? from : '/admin');
}
