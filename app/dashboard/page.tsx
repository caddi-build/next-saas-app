import { redirect } from 'next/navigation';

import { createClient, isSupabaseConfigured } from '../../lib/supabase/server';

export const metadata = { title: 'Dashboard' };

export default async function DashboardPage() {
  if (!isSupabaseConfigured()) {
    return (
      <main>
        <h2>Dashboard</h2>
        <p className="muted">
          Supabase is not configured yet. Set <code>NEXT_PUBLIC_SUPABASE_URL</code> and{' '}
          <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> in <code>.env.local</code> to enable auth.
        </p>
      </main>
    );
  }

  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect('/auth/sign-in');

  return (
    <main>
      <h2>Dashboard</h2>
      <p>Signed in as {data.user.email}.</p>
      <p className="muted">
        This page is server-rendered and protected. Replace it with your real app.
      </p>
    </main>
  );
}
