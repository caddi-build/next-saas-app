import Link from 'next/link';

import { AuthForm } from '../../../components/auth-form';

export const metadata = { title: 'Sign in' };

export default function SignInPage() {
  return (
    <main>
      <section className="card">
        <h2>Sign in</h2>
        <AuthForm mode="sign-in" />
        <p className="muted" style={{ marginTop: '1rem' }}>
          No account? <Link href="/auth/sign-up">Sign up</Link>.
        </p>
      </section>
    </main>
  );
}
