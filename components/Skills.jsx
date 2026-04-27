'use client';

import { SectionHeading, FadeUp } from './Section';

const groups = [
  {
    title: 'Design Tools',
    items: ['Figma', 'Adobe XD', 'Photoshop', 'Illustrator', 'Framer', 'Maze'],
  },
  {
    title: 'UX Skills',
    items: [
      'User Research',
      'Wireframing',
      'Prototyping',
      'Usability Testing',
      'Information Architecture',
      'User Personas',
      'Journey Mapping',
      'Heuristic Evaluation',
    ],
  },
  {
    title: 'Technical',
    items: [
      'Design Systems',
      'WCAG 2.1',
      'Responsive Design',
      'Figma Dev Mode',
      'Micro-interactions',
      'AI-Assisted Design',
      'A/B Testing',
      'Agile / Scrum',
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <SectionHeading eyebrow="Toolkit" title="Skills & Tools" />

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {groups.map((g, gi) => (
            <FadeUp
              key={g.title}
              delay={gi * 0.08}
              className="bg-white border border-warm rounded-2xl p-6 md:p-7"
            >
              <h3 className="font-display text-lg font-semibold text-charcoal mb-5">
                {g.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <span
                    key={it}
                    className="inline-flex text-sm px-3.5 py-1.5 rounded-full bg-blush text-rose-accent border border-[#F3D4DF]"
                  >
                    {it}
                  </span>
                ))}
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
