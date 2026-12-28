'use client';

import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import Magnetic from '@/components/ui/Magnetic';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 900));
    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="section-pad bg-offwhite text-ink">
      <div className="shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="kicker mb-5 text-amber-deep">Contact</p>
          <h2 className="display-title text-5xl md:text-6xl">Let&apos;s build something great.</h2>
          <p className="mt-6 max-w-md text-lg leading-8 text-[#5d564c]">
            Available for full-time work and selected collaborations. Tell me about the product, the constraint, and the outcome you need.
          </p>

          <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-[#1a1612]/10 bg-white/50 px-4 py-2 text-sm">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-600" />
            Available for work
          </div>

          <div className="mt-8 space-y-3 text-[#3f3932]">
            <a href="mailto:sohaibiqbal3429@gmail.com" className="block hover:text-ink">
              sohaibiqbal3429@gmail.com
            </a>
            <a href="tel:+923345451159" className="block hover:text-ink">
              +92 33 455 1159
            </a>
            <p>Islamabad / Rawalpindi, Pakistan</p>
          </div>

          <div className="mt-8 flex gap-3">
            {[
              { href: 'https://github.com/sohaibiqbal3429', icon: Github, label: 'GitHub' },
              {
                href: 'https://www.linkedin.com/in/muhammad-sohaib-085164268',
                icon: Linkedin,
                label: 'LinkedIn',
              },
              { href: 'mailto:sohaibiqbal3429@gmail.com', icon: Mail, label: 'Email' },
            ].map(({ href, icon: Icon, label }) => (
              <Magnetic key={label}>
                <a
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#1a1612]/15 hover:border-amber-deep"
                >
                  <Icon size={18} />
                </a>
              </Magnetic>
            ))}
          </div>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[1.6rem] border border-[#1a1612]/10 bg-white/60 p-6 md:p-8"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <label className="block text-sm">
              Your name
              <input
                required
                value={formData.name}
                onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                className="mt-2 w-full rounded-xl border border-[#1a1612]/10 bg-white px-4 py-3 outline-none transition focus:border-amber-deep"
                placeholder="Your name"
              />
            </label>
            <label className="block text-sm">
              Your email
              <input
                required
                type="email"
                value={formData.email}
                onChange={(event) => setFormData({ ...formData, email: event.target.value })}
                className="mt-2 w-full rounded-xl border border-[#1a1612]/10 bg-white px-4 py-3 outline-none transition focus:border-amber-deep"
                placeholder="you@company.com"
              />
            </label>
          </div>
          <label className="mt-5 block text-sm">
            Subject
            <input
              required
              value={formData.subject}
              onChange={(event) => setFormData({ ...formData, subject: event.target.value })}
              className="mt-2 w-full rounded-xl border border-[#1a1612]/10 bg-white px-4 py-3 outline-none transition focus:border-amber-deep"
              placeholder="Project inquiry"
            />
          </label>
          <label className="mt-5 block text-sm">
            Message
            <textarea
              required
              rows={5}
              value={formData.message}
              onChange={(event) => setFormData({ ...formData, message: event.target.value })}
              className="mt-2 w-full resize-none rounded-xl border border-[#1a1612]/10 bg-white px-4 py-3 outline-none transition focus:border-amber-deep"
              placeholder="What are we building?"
            />
          </label>
          <button
            type="submit"
            disabled={isSubmitting || submitted}
            className={`mt-6 w-full ${
              submitted
                ? 'inline-flex min-h-12 items-center justify-center rounded-full bg-emerald-700 px-5 font-semibold text-white'
                : 'amber-btn disabled:opacity-70'
            }`}
          >
            {submitted ? 'Message sent successfully' : isSubmitting ? 'Sending...' : 'Send message'}
          </button>
        </motion.form>
      </div>
    </section>
  );
}
