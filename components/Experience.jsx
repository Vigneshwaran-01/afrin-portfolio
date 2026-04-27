'use client';

import { SectionHeading, FadeUp } from './Section';
import { MapPin, Calendar } from 'lucide-react';

const bullets = [
  'Collaborated with product and development teams across Agile sprints to deliver end-to-end design for web & mobile.',
  'Conducted user research, synthesised insights into personas and journey maps to guide product decisions.',
  'Built high-fidelity Figma prototypes and maintained a scalable, reusable design system.',
  'Ran usability testing in Maze and iterated on designs based on qualitative and quantitative feedback.',
  'Ensured WCAG 2.1 AA accessibility across components, typography, contrast and interactions.',
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <SectionHeading eyebrow="Career" title="Experience" />

        <FadeUp>
          <div className="relative bg-white border border-warm rounded-2xl p-6 md:p-10 shadow-[0_1px_0_rgba(44,44,42,0.03)]">
            <span className="absolute left-0 top-6 bottom-6 w-[3px] rounded-full bg-rose-accent" />

            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pl-4 md:pl-6">
              <div>
                <h3 className="font-display text-xl md:text-2xl font-semibold text-charcoal">
                  UI/UX Design Intern
                </h3>
                <p className="mt-1 text-rose-accent font-medium">Login360</p>
              </div>
              <div className="flex flex-col md:items-end gap-1.5 text-sm text-charcoal/60">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={14} /> October 2025 – April 2026
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={14} /> Chennai · On-site
                </span>
              </div>
            </div>

            <ul className="mt-6 pl-4 md:pl-6 space-y-3">
              {bullets.map((b, i) => (
                <li key={i} className="flex gap-3 text-charcoal/80 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-rose-accent shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
