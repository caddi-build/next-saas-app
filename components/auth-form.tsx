'use client';

// Email + password auth form. Toggles between sign-in and sign-up modes.
// Uses the browser Supabase client; on success we hard-navigate to the
// dashboard so the server picks up the new cookies.

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';

import { createClient } from '../lib/supabase/client';

export function AuthForm({ mode }: { mode: 'sign-in' | 'sign-up' }) {
  const router = useRouter();
  const [status, setStatus] = useState<'idle' | 'pending' | 'sent'>('idle');
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('pending');
    setError(null);
    const data = new FormData(e.currentTarget);
    const email = String(data.get('email') ?? '');
    const password = String(data.get('password') ?? '');
    const supabase = createClient();

    if (mode === 'sign-in') {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setStatus('idle');
        setError(error.message);
        return;
      }
      router.push('/dashboard');
      router.refresh();
    } else {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });
      if (error) {
        setStatus('idle');
        setError(error.message);
        return;
      }
      setStatus('sent');
    }
  };

  if (status === 'sent') {
    return <p>Check your email for a confirmation link.</p>;
  }

  return (
    <form className="auth-form" onSubmit={onSubmit}>
      <input type="email" name="email" placeholder="Email" autoComplete="email" required />
      <input
        type="password"
        name="password"
        placeholder="Password"
        autoComplete={mode === 'sign-in' ? 'current-password' : 'new-password'}
        required
        minLength={6}
      />
      <button type="submit" disabled={status === 'pending'}>
        {status === 'pending' ? 'Working…' : mode === 'sign-in' ? 'Sign in' : 'Sign up'}
      </button>
      {error ? <p role="alert">{error}</p> : null}
    </form>
  );
}
