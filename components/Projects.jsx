'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeading } from './Section';

const projects = [
  {
    name: 'GlowKit',
    tags: ['Mobile App', 'E-Commerce'],
    tools: ['Figma', 'Photoshop', 'Illustrator'],
    description:
      'End-to-end mobile app design for a skincare brand — onboarding, product discovery, and a streamlined 3-step checkout. 40+ screens, 87% task completion rate in usability testing.',
    accent: 'from-[#FBEAF0] to-[#F6DCE5]',
    number: '01',
  },
  {
    name: 'Voyage',
    tags: ['Mobile App', 'Travel & Tourism'],
    tools: ['Figma', 'Photoshop', 'Adobe XD'],
    description:
      'AI-powered travel planning app for India tourism with a personalised itinerary builder. 50+ screens, 2 rounds of usability testing, 40% reduction in task error rate.',
    accent: 'from-[#F6DCE5] to-[#FBEAF0]',
    number: '02',
  },
  {
    name: 'MedTrack',
    tags: ['Web App', 'Healthcare'],
    tools: ['Figma', 'Framer'],
    description:
      'Responsive dashboard for patients and healthcare providers to monitor vitals, medications and appointments. WCAG 2.1 AA compliant with live data visualisations.',
    accent: 'from-[#FBEAF0] to-[#F6DCE5]',
    number: '03',
  },
];

function ProjectCard({ p, i }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: i * 0.08, ease: 'easeOut' }}
      whileHover={{ scale: 1.015 }}
      className="group relative bg-white border border-warm rounded-3xl p-6 md:p-8 overflow-hidden transition-colors hover:border-[#E9D7DC]"
    >
      {/* preview block */}
      <div
        className={`relative aspect-[4/3] rounded-2xl bg-gradient-to-br ${p.accent} mb-6 flex items-end justify-between p-5 overflow-hidden`}
      >
        <div className="absolute inset-0 opacity-40">
          <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/60 blur-2xl" />
          <div className="absolute bottom-0 left-10 w-32 h-32 rounded-full bg-rose-accent/10 blur-2xl" />
        </div>
        <span className="relative font-display text-6xl md:text-7xl font-bold text-rose-accent/50">
          {p.number}
        </span>
        <span className="relative text-xs md:text-sm font-medium text-charcoal/60 bg-white/70 backdrop-blur px-3 py-1 rounded-full">
          Case Study
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-3">
        {p.tags.map((t) => (
          <span
            key={t}
            className="text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-blush text-rose-accent border border-[#F3D4DF]"
          >
            {t}
          </span>
        ))}
      </div>

      <h3 className="font-display text-2xl md:text-[1.7rem] font-semibold text-charcoal">
        {p.name}
      </h3>

      <p className="mt-3 text-charcoal/70 leading-relaxed text-[15px]">
        {p.description}
      </p>

      <div className="mt-5 text-xs text-muted-warm">
        <span className="uppercase tracking-wider">Tools · </span>
        {p.tools.join(' · ')}
      </div>

      <div className="mt-6 pt-5 border-t border-warm flex items-center justify-between">
        <span className="text-sm text-charcoal/50">Coming soon</span>
        <span className="inline-flex items-center gap-1 text-sm font-medium text-rose-accent group-hover:gap-2 transition-all">
          View Project <ArrowUpRight size={15} />
        </span>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="work" className="py-24 md:py-32 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects I'm proud of"
          description="A small selection of recent work across e-commerce, travel and healthcare — each shaped by research, iteration and care."
        />

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((p, i) => (
            <ProjectCard key={p.name} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
