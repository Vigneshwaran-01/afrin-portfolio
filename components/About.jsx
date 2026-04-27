'use client';

import { SectionHeading, FadeUp } from './Section';

const stats = [
  { label: 'Projects', value: '3+' },
  { label: 'Months Experience', value: '6' },
  { label: 'Screens Designed', value: '40+' },
  { label: 'Task Completion', value: '87%' },
];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <SectionHeading eyebrow="About" title="About Me" />

        <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-start">
          <FadeUp className="md:col-span-7">
            <p className="text-lg md:text-xl leading-relaxed text-charcoal/80">
              UI/UX Designer and Product Designer with{' '}
              <span className="text-charcoal font-medium">6 months of hands-on internship experience</span>{' '}
              delivering end-to-end design for web and mobile applications. Proficient in the full design lifecycle — user research, wireframing, high-fidelity prototyping, design systems, and usability testing.
            </p>
            <p className="mt-5 text-base md:text-lg leading-relaxed text-charcoal/70">
              I care about the quiet details — the pause before a tap, the rhythm of a checkout, the warmth of a well-placed word. My goal is always to make the complex feel simple, and the simple feel considered.
            </p>
          </FadeUp>

          <FadeUp delay={0.1} className="md:col-span-5">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="p-5 md:p-6 rounded-2xl bg-blush/60 border border-[#F3D8DF]"
                >
                  <div className="font-display text-3xl md:text-4xl font-semibold text-rose-accent">
                    {s.value}
                  </div>
                  <div className="mt-1 text-sm text-charcoal/70">{s.label}</div>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
