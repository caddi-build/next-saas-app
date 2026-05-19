'use client';

// Submits to a Caddi form endpoint.

import { useState, type FormEvent } from 'react';

const CADDI_FORM_SLUG = process.env.NEXT_PUBLIC_CADDI_FORM_SLUG_CONTACT ?? 'contact';
const CADDI_FORM_URL = `https://caddi.build/api/f/${CADDI_FORM_SLUG}`;

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    setError(null);
    const form = new FormData(e.currentTarget);
    try {
      const res = await fetch(CADDI_FORM_URL, { method: 'POST', body: form });
      if (!res.ok) throw new Error(`status ${res.status}`);
      setStatus('sent');
      e.currentTarget.reset();
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Network error');
    }
  };

  if (status === 'sent') {
    return <p>Thanks — we&apos;ll be in touch.</p>;
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      <input type="text" name="name" placeholder="Your name" required autoComplete="name" />
      <input type="email" name="email" placeholder="Email" required autoComplete="email" />
      <textarea name="message" placeholder="Tell us about your team" rows={4} required />
      <input
        type="text"
        name="__caddi_honeypot"
        tabIndex={-1}
        autoComplete="off"
        style={{ display: 'none' }}
      />
      <button type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send'}
      </button>
      {error ? <p role="alert">{error}</p> : null}
    </form>
  );
}
