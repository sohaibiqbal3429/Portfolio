'use client';

import { motion } from 'framer-motion';

const education = [
  {
    degree: "Associate's Degree – Computer Science",
    institution: 'Virtual University of Pakistan',
    location: 'Pakistan',
    period: 'Sep 2024 – Dec 2026',
  },
  {
    degree: 'Diploma of Associate Engineering – Computer Information Technology',
    institution: 'Punjab Board of Technical Education (PBTE), Lahore',
    location: 'Lahore, Pakistan',
    period: 'Sep 2021 – Jul 2024',
  },
];

const certifications = [
  { name: 'Full Stack Development', issuer: 'Various Platforms' },
  { name: 'React Native', issuer: 'Mobile App Development' },
  { name: 'AWS Cloud Basics', issuer: 'Amazon Web Services' },
];

export default function Education() {
  return (
    <section id="education" className="section-pad relative">
      <div className="shell">
        <p className="kicker mb-5">Education</p>
        <h2 className="display-title mb-12 max-w-2xl text-5xl md:text-6xl">Foundations that still show up in the work.</h2>

        <div className="grid gap-5 md:grid-cols-2">
          {education.map((item, index) => (
            <motion.article
              key={item.institution}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="panel rounded-[1.4rem] p-6"
            >
              <p className="text-xs tracking-[0.2em] text-amber uppercase">{item.period}</p>
              <h3 className="mt-3 text-2xl">{item.degree}</h3>
              <p className="mt-2 text-muted">{item.institution}</p>
              <p className="mt-1 text-sm text-muted">{item.location}</p>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {certifications.map((cert) => (
            <div key={cert.name} className="rounded-2xl border border-line bg-surface px-5 py-4">
              <p className="text-foreground">{cert.name}</p>
              <p className="mt-1 text-sm text-muted">{cert.issuer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
