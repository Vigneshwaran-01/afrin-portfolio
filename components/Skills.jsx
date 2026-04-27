'use client';

import { SectionHeading, FadeUp } from './Section';

const row1 = ['Figma', 'Adobe XD', 'Photoshop', 'Illustrator', 'Framer', 'Maze', 'Notion', 'Principle'];
const row2 = [
  'User Research',
  'Wireframing',
  'Prototyping',
  'Usability Testing',
  'Information Architecture',
  'User Personas',
  'Journey Mapping',
  'Heuristic Evaluation',
];
const row3 = [
  'Design Systems',
  'WCAG 2.1',
  'Responsive Design',
  'Figma Dev Mode',
  'Micro-interactions',
  'AI-Assisted Design',
  'A/B Testing',
  'Agile / Scrum',
];

function MarqueeRow({ items, reverse = false, speed = 'marquee-slow', variant = 'filled' }) {
  // duplicate items for seamless loop
  const loop = [...items, ...items];
  return (
    <div className="marquee py-2">
      <ul className={`marquee-track ${speed} ${reverse ? 'marquee-track-reverse' : ''}`}>
        {loop.map((it, i) => (
          <li key={`${it}-${i}`} className="flex items-center gap-10 shrink-0">
            <span
              className={
                variant === 'filled'
                  ? 'font-display text-3xl md:text-5xl font-semibold text-charcoal whitespace-nowrap'
                  : 'font-editorial text-3xl md:text-5xl text-rose-accent whitespace-nowrap'
              }
            >
              {it}
            </span>
            <span aria-hidden className="h-2 w-2 rounded-full bg-rose-accent/60 shrink-0" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32 scroll-mt-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <SectionHeading
          eyebrow="Toolkit"
          title="Skills &"
          italic="tools."
          description="The craft and the craft‑knives. Hover any row to pause it."
          index="(03)"
        />
      </div>

      {/* Marquee bands */}
      <div className="relative py-4 md:py-6 space-y-2 md:space-y-4 border-y border-warm bg-gradient-to-b from-[#FDFAF7] via-[#FBF3EF] to-[#FDFAF7]">
        <FadeUp>
          <MarqueeRow items={row1} speed="marquee-fast" variant="filled" />
        </FadeUp>
        <FadeUp delay={0.1}>
          <MarqueeRow items={row2} reverse speed="marquee-slow" variant="italic" />
        </FadeUp>
        <FadeUp delay={0.15}>
          <MarqueeRow items={row3} speed="marquee-slow" variant="filled" />
        </FadeUp>
      </div>

      {/* Grid beneath marquees — categorized chips */}
      <div className="max-w-6xl mx-auto px-6 md:px-10 mt-16 md:mt-20">
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {[
            { title: 'Design Tools', items: row1.slice(0, 6), number: '01' },
            { title: 'UX Skills', items: row2, number: '02' },
            { title: 'Technical', items: row3, number: '03' },
          ].map((g, gi) => (
            <FadeUp
              key={g.title}
              delay={gi * 0.08}
              className="relative bg-white border border-warm rounded-2xl p-6 md:p-7 overflow-hidden hover:border-[#E9D7DC] transition-colors"
            >
              <span className="absolute right-4 top-3 font-editorial text-5xl md:text-6xl text-blush leading-none select-none">
                {g.number}
              </span>
              <h3 className="relative font-display text-lg font-semibold text-charcoal mb-5">
                {g.title}
              </h3>
              <div className="relative flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <span
                    key={it}
                    className="inline-flex items-center gap-1.5 text-sm px-3.5 py-1.5 rounded-full bg-blush text-rose-accent border border-[#F3D4DF]"
                  >
                    <span className="h-1 w-1 rounded-full bg-rose-accent/70" />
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
