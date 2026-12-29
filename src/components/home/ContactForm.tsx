'use client';

import { FormEvent, useState } from 'react';
import { site } from '@/data/site';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'ready'>('idle');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const subject = String(data.get('subject') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    const body = [`Name: ${name}`, `Email: ${email}`, '', message].join('\n');
    const href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setStatus('ready');
  };

  return (
    <form onSubmit={handleSubmit} className="border-t border-line pt-2">
      <div className="grid gap-6 md:grid-cols-2">
        <label className="block text-sm text-muted">
          Name
          <input required name="name" autoComplete="name" className="field mt-1" placeholder="Your name" />
        </label>
        <label className="block text-sm text-muted">
          Email
          <input
            required
            type="email"
            name="email"
            autoComplete="email"
            className="field mt-1"
            placeholder="you@company.com"
          />
        </label>
      </div>
      <label className="mt-6 block text-sm text-muted">
        Subject
        <input required name="subject" className="field mt-1" placeholder="Project inquiry" />
      </label>
      <label className="mt-6 block text-sm text-muted">
        Message
        <textarea
          required
          name="message"
          rows={5}
          className="field mt-1 resize-y"
          placeholder="What are we building?"
        />
      </label>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button type="submit" className="btn">
          Open email draft
        </button>
        <p className="text-sm text-muted" aria-live="polite">
          {status === 'ready'
            ? 'Your email app should open with the draft. If it does not, write directly to the address above.'
            : 'This opens a draft in your email app. Nothing is sent from this page.'}
        </p>
      </div>
    </form>
  );
}
