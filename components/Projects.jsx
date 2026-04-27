'use client';

import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeading } from './Section';

const projects = [
  {
    name: 'GlowKit',
    italic: 'skincare.',
    tags: ['Mobile App', 'E-Commerce'],
    tools: ['Figma', 'Photoshop', 'Illustrator'],
    description:
      'End-to-end mobile app design for a skincare brand — onboarding, product discovery, and a streamlined 3-step checkout. 40+ screens, 87% task completion in usability testing.',
    metrics: [
      { k: 'Screens', v: '40+' },
      { k: 'Task completion', v: '87%' },
      { k: 'Year', v: '2025' },
    ],
    accent: 'from-[#FBEAF0] via-[#F6DCE5] to-[#F1C8D6]',
    deviceAccent: '#D4537E',
    number: '01',
    year: '2025',
    role: 'Product & Visual',
    kind: 'phone',
  },
  {
    name: 'Voyage',
    italic: 'travel.',
    tags: ['Mobile App', 'Travel & Tourism'],
    tools: ['Figma', 'Photoshop', 'Adobe XD'],
    description:
      'AI-powered travel planning app for India tourism with a personalised itinerary builder. 50+ screens, 2 rounds of usability testing, 40% reduction in task error rate.',
    metrics: [
      { k: 'Screens', v: '50+' },
      { k: 'Error reduction', v: '40%' },
      { k: 'Year', v: '2025' },
    ],
    accent: 'from-[#F6DCE5] via-[#FBEAF0] to-[#FDEEF3]',
    deviceAccent: '#B8416A',
    number: '02',
    year: '2025',
    role: 'UX Research & UI',
    kind: 'phone',
  },
  {
    name: 'MedTrack',
    italic: 'healthcare.',
    tags: ['Web App', 'Healthcare'],
    tools: ['Figma', 'Framer'],
    description:
      'Responsive dashboard for patients and healthcare providers to monitor vitals, medications and appointments. WCAG 2.1 AA compliant with live data visualisations.',
    metrics: [
      { k: 'Accessibility', v: 'AA' },
      { k: 'Platform', v: 'Web' },
      { k: 'Year', v: '2026' },
    ],
    accent: 'from-[#FDEEF3] via-[#F6DCE5] to-[#FBEAF0]',
    deviceAccent: '#D4537E',
    number: '03',
    year: '2026',
    role: 'Product Designer',
    kind: 'browser',
  },
];

/* -- Mock device preview: pure CSS phone OR browser -- */
function DeviceMock({ p }) {
  // parallax tilt on pointer move (smooth, GPU)
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const sRx = useSpring(rx, { stiffness: 140, damping: 18, mass: 0.4 });
  const sRy = useSpring(ry, { stiffness: 140, damping: 18, mass: 0.4 });
  const rotateX = useTransform(sRx, (v) => `${v}deg`);
  const rotateY = useTransform(sRy, (v) => `${v}deg`);

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ry.set(x * 8);
    rx.set(-y * 6);
  };
  const handleLeave = () => { rx.set(0); ry.set(0); };

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 1000 }}
      className={`relative aspect-[4/3] md:aspect-[5/4] rounded-[28px] bg-gradient-to-br ${p.accent} overflow-hidden tilt-hover`}
    >
      {/* ambient blobs */}
      <div className="absolute -top-10 -right-10 w-52 h-52 rounded-full bg-white/50 blur-3xl" />
      <div className="absolute bottom-0 left-10 w-44 h-44 rounded-full bg-rose-accent/15 blur-3xl" />

      {/* huge italic number in background */}
      <span className="absolute left-5 top-3 font-editorial text-[7rem] md:text-[9rem] leading-none text-white/60 select-none">
        {p.number}
      </span>

      {/* shimmer pass */}
      <div className="shimmer" />

      {/* device */}
      <div className="absolute inset-0 flex items-center justify-center">
        {p.kind === 'phone' ? <PhoneMock accent={p.deviceAccent} /> : <BrowserMock accent={p.deviceAccent} />}
      </div>

      {/* floating pill */}
      <div className="absolute right-4 top-4 z-10 inline-flex items-center gap-1.5 text-[11px] font-medium text-charcoal/70 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white">
        <span className="h-1.5 w-1.5 rounded-full bg-rose-accent" />
        Case Study · {p.year}
      </div>
    </motion.div>
  );
}

function PhoneMock({ accent }) {
  return (
    <div
      style={{ transform: 'translateZ(30px)' }}
      className="relative w-[44%] max-w-[220px] aspect-[9/19] rounded-[32px] bg-white shadow-[0_20px_60px_-20px_rgba(180,60,100,0.4),0_8px_20px_-8px_rgba(44,44,42,0.2)] p-2.5"
    >
      <div className="absolute left-1/2 -translate-x-1/2 top-2 h-1.5 w-16 rounded-full bg-charcoal/10" />
      <div className="h-full w-full rounded-[22px] bg-[#FBEAF0] overflow-hidden relative">
        {/* header */}
        <div className="absolute inset-x-0 top-0 h-12 flex items-end px-3 pb-1.5">
          <div className="h-1.5 w-10 rounded-full bg-white/70" />
        </div>
        {/* hero card */}
        <div className="absolute inset-x-3 top-12 h-[38%] rounded-2xl" style={{ background: `linear-gradient(135deg, ${accent}, #2C2C2A)` }}>
          <div className="p-2.5">
            <div className="h-1 w-10 rounded-full bg-white/70" />
            <div className="mt-1.5 h-1 w-16 rounded-full bg-white/50" />
          </div>
        </div>
        {/* grid */}
        <div className="absolute inset-x-3 top-[55%] grid grid-cols-2 gap-2">
          {[0,1,2,3].map((i) => (
            <div key={i} className="aspect-square rounded-xl bg-white/80">
              <div className="h-full w-full flex items-end p-1.5">
                <div className="h-1 w-6 rounded-full" style={{ background: accent, opacity: 0.7 }} />
              </div>
            </div>
          ))}
        </div>
        {/* bottom bar */}
        <div className="absolute inset-x-3 bottom-2 h-5 rounded-full bg-white flex items-center justify-around px-2">
          {[0,1,2,3].map((i) => (
            <span key={i} className="h-1 w-1 rounded-full" style={{ background: i === 0 ? accent : '#2C2C2A33' }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function BrowserMock({ accent }) {
  return (
    <div
      style={{ transform: 'translateZ(30px)' }}
      className="relative w-[78%] md:w-[72%] max-w-[520px] aspect-[16/10] rounded-2xl bg-white shadow-[0_20px_60px_-20px_rgba(180,60,100,0.4),0_8px_20px_-8px_rgba(44,44,42,0.15)] overflow-hidden border border-warm"
    >
      {/* chrome */}
      <div className="h-7 px-3 flex items-center gap-1.5 border-b border-warm bg-[#FDFAF7]">
        <span className="h-2 w-2 rounded-full bg-[#F5C2CF]" />
        <span className="h-2 w-2 rounded-full bg-[#F3D7DF]" />
        <span className="h-2 w-2 rounded-full bg-[#EFE6E0]" />
        <span className="ml-3 h-2 w-24 rounded-full bg-[#F4EAE4]" />
      </div>
      {/* content */}
      <div className="grid grid-cols-12 gap-2 p-3 h-[calc(100%-28px)]">
        <div className="col-span-3 rounded-lg bg-[#FBEAF0] p-2 space-y-1.5">
          {[0,1,2,3,4].map((i) => (
            <div key={i} className="h-1.5 rounded-full" style={{ width: `${70 - i*8}%`, background: i===0 ? accent : 'rgba(44,44,42,0.15)' }} />
          ))}
        </div>
        <div className="col-span-9 grid grid-rows-6 gap-2">
          <div className="row-span-2 rounded-lg" style={{ background: `linear-gradient(135deg, ${accent}, #2C2C2A)` }} />
          <div className="row-span-4 grid grid-cols-3 gap-2">
            <div className="rounded-lg bg-[#F6DCE5]" />
            <div className="rounded-lg bg-[#FDEEF3]" />
            <div className="rounded-lg bg-[#FBEAF0]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectRow({ p, i, total }) {
  const reverse = i % 2 === 1;
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
      className="group grid md:grid-cols-12 gap-8 md:gap-12 items-center py-10 md:py-16 border-t border-warm"
    >
      {/* text */}
      <div className={`md:col-span-5 ${reverse ? 'md:order-2' : 'md:order-1'}`}>
        <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.22em] text-charcoal/50">
          <span className="font-editorial text-rose-accent text-2xl leading-none">{p.number}</span>
          <span className="h-px w-8 bg-charcoal/20" />
          <span>{String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
        </div>

        <h3 className="mt-5 font-display text-4xl md:text-5xl lg:text-6xl leading-[1] font-semibold tracking-tight text-charcoal">
          {p.name}
          <br />
          <span className="font-editorial text-rose-accent font-normal">{p.italic}</span>
        </h3>

        <div className="mt-5 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <span
              key={t}
              className="text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 rounded-full bg-blush text-rose-accent border border-[#F3D4DF]"
            >
              {t}
            </span>
          ))}
        </div>

        <p className="mt-5 text-charcoal/70 leading-relaxed text-[15px] md:text-base max-w-lg">
          {p.description}
        </p>

        {/* metrics strip */}
        <div className="mt-7 grid grid-cols-3 gap-3 max-w-md">
          {p.metrics.map((m) => (
            <div key={m.k} className="border-t border-warm pt-3">
              <div className="font-display text-xl md:text-2xl font-semibold text-charcoal">{m.v}</div>
              <div className="text-[11px] uppercase tracking-wider text-charcoal/50 mt-0.5">{m.k}</div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-5">
          <span className="text-xs text-charcoal/50 uppercase tracking-[0.18em]">{p.role}</span>
          <a
            href="#"
            className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-rose-accent"
            aria-disabled
            onClick={(e) => e.preventDefault()}
          >
            View case
            <ArrowUpRight size={15} className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </a>
        </div>
      </div>

      {/* visual */}
      <div className={`md:col-span-7 ${reverse ? 'md:order-1' : 'md:order-2'}`}>
        <DeviceMock p={p} />
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="work" className="relative py-24 md:py-32 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects I’m"
          italic="proud of."
          description="A small selection of recent work across e-commerce, travel and healthcare — each shaped by research, iteration and care."
          index="(02)"
        />

        <div>
          {projects.map((p, i) => (
            <ProjectRow key={p.name} p={p} i={i} total={projects.length} />
          ))}
          <div className="border-t border-warm" />
        </div>
      </div>
    </section>
  );
}
