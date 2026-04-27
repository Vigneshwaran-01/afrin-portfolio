'use client';

import { SectionHeading, FadeUp } from './Section';
import { Award } from 'lucide-react';

const certs = [
  { title: 'UI/UX Design Internship', org: 'Login360', date: 'Apr – Oct 2025' },
  { title: 'UI/UX Design Certification', org: 'Login360', date: 'Nov 2025 – Apr 2026' },
  { title: 'UI/UX Design Bootcamp — Zero to Mastery', org: 'Udemy', date: 'Jan 2026' },
  { title: 'The Complete App Design Course', org: 'Udemy', date: 'Nov 2025' },
  { title: 'Figma UI/UX Design Essentials', org: 'Udemy', date: 'Sep 2025' },
  { title: 'User Experience Design Fundamentals', org: 'Udemy', date: '' },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 md:py-32 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <SectionHeading eyebrow="Learning" title="Certifications" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {certs.map((c, i) => (
            <FadeUp
              key={c.title}
              delay={i * 0.05}
              className="group flex items-start gap-4 bg-white border border-warm rounded-2xl p-5 hover:border-[#E9D7DC] transition-colors"
            >
              <div className="shrink-0 h-10 w-10 rounded-xl bg-blush flex items-center justify-center text-rose-accent">
                <Award size={18} />
              </div>
              <div>
                <h3 className="font-medium text-charcoal leading-snug">{c.title}</h3>
                <p className="mt-1 text-sm text-charcoal/60">
                  {c.org}
                  {c.date ? ` · ${c.date}` : ''}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
