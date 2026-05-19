import { NextResponse, type NextRequest } from 'next/server';

import { createClient, isSupabaseConfigured } from '../../../lib/supabase/server';

// Sign the user out and redirect home. POST keeps it CSRF-safe; we also
// allow GET for a no-JS fallback link in the topbar.

async function handle(request: NextRequest) {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  const url = new URL('/', request.url);
  return NextResponse.redirect(url);
}

export const GET = handle;
export const POST = handle;
