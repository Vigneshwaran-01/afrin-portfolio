'use client';

import { motion } from 'framer-motion';

export function SectionHeading({ eyebrow, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="mb-12 md:mb-16"
    >
      {eyebrow && (
        <div className="flex items-center gap-2 mb-4 text-rose-accent text-xs uppercase tracking-[0.18em]">
          <span className="h-px w-8 bg-rose-accent/50" />
          {eyebrow}
        </div>
      )}
      <h2 className="font-display text-3xl md:text-5xl font-semibold tracking-tight text-charcoal">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-charcoal/70 text-base md:text-lg max-w-2xl">
          {description}
        </p>
      )}
    </motion.div>
  );
}

export function FadeUp({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
