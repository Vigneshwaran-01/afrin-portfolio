'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Download, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 md:pt-40 pb-20 md:pb-28">
      {/* soft blush ambient shapes */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-[460px] h-[460px] rounded-full bg-blush-2 opacity-60 blur-3xl" />
      <div className="pointer-events-none absolute top-40 -left-32 w-[360px] h-[360px] rounded-full bg-blush opacity-70 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="inline-flex items-center gap-2 text-xs md:text-sm px-3.5 py-1.5 rounded-full bg-blush text-rose-accent border border-[#F3D4DF] mb-8"
        >
          <Sparkles size={14} />
          <span>Available for new opportunities</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="font-display text-[2.6rem] leading-[1.05] sm:text-5xl md:text-6xl lg:text-[4.5rem] font-semibold tracking-tight text-charcoal max-w-4xl"
        >
          Designing experiences that feel{' '}
          <span className="relative inline-block">
            <span className="relative z-10 text-rose-accent italic font-medium">human.</span>
            <span className="absolute left-0 right-0 bottom-1 h-3 md:h-4 bg-blush-2 -z-0 rounded" />
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: 'easeOut' }}
          className="mt-6 text-lg md:text-xl text-charcoal/70 max-w-2xl"
        >
          UI/UX & Product Designer · Chennai, India
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.28, ease: 'easeOut' }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <a
            href="#work"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-rose-accent text-white text-sm font-medium hover:bg-rose-accent-dark transition-colors"
          >
            View My Work
            <ArrowRight size={16} />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#E9D7DC] text-charcoal text-sm font-medium hover:bg-blush transition-colors"
          >
            <Download size={16} />
            Download Resume
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 text-sm text-muted-warm"
        >
          6 months experience  ·  End-to-end design  ·  Figma  ·  Research
        </motion.p>
      </div>
    </section>
  );
}
