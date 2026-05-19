import Link from 'next/link';

import { ContactForm } from '../components/contact-form';

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <h1>The fastest way to build your SaaS</h1>
        <p>
          One-line value prop goes here. Replace this paragraph with the most specific possible
          promise — what they get, by when, for what price.
        </p>
        <Link href="/auth/sign-up" className="cta">
          Get started →
        </Link>
      </section>

      <section>
        <h2>Talk to us</h2>
        <p className="muted">Have a question before you sign up? Send a note.</p>
        <ContactForm />
      </section>
    </main>
  );
}
