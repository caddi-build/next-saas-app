import Link from 'next/link';

import { AuthForm } from '../../../components/auth-form';

export const metadata = { title: 'Sign up' };

export default function SignUpPage() {
  return (
    <main>
      <section className="card">
        <h2>Create your account</h2>
        <AuthForm mode="sign-up" />
        <p className="muted" style={{ marginTop: '1rem' }}>
          Already have one? <Link href="/auth/sign-in">Sign in</Link>.
        </p>
      </section>
    </main>
  );
}
