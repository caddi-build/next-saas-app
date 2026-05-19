import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';

import { PinpointsLoader } from '../components/pinpoints-loader';
import { createClient, isSupabaseConfigured } from '../lib/supabase/server';

import './globals.css';

export const metadata: Metadata = {
  title: 'Acme — built with Caddi',
  description: 'A Next.js + Supabase SaaS starter shipped with Caddi.',
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  let signedIn = false;
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    signedIn = !!data.user;
  }

  return (
    <html lang="en">
      <body>
        <div className="shell">
          <header className="topbar">
            <Link href="/" className="brand">
              Acme
            </Link>
            <nav>
              {signedIn ? (
                <>
                  <Link href="/dashboard">Dashboard</Link>
                  <Link href="/auth/sign-out">Sign out</Link>
                </>
              ) : (
                <>
                  <Link href="/auth/sign-in">Sign in</Link>
                  <Link href="/auth/sign-up">Sign up</Link>
                </>
              )}
            </nav>
          </header>
          {children}
        </div>
        <PinpointsLoader />
      </body>
    </html>
  );
}
