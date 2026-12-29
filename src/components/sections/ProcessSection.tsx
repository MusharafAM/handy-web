'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sprout, MousePointerClick, ScanEye, Rocket } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Highlight from '@/components/ui/Highlight';
import { PROCESS_STEPS } from '@/data/process';

const STAGES = [
  { label: 'Crawl',       Icon: Sprout,           bg: 'bg-amber-50',      ring: 'ring-amber-100',      iconColor: 'text-amber-500'      },
  { label: 'First steps', Icon: MousePointerClick, bg: 'bg-sky-50',        ring: 'ring-sky-100',        iconColor: 'text-sky-500'        },
  { label: 'Walk',        Icon: ScanEye,           bg: 'bg-brand-teal-50', ring: 'ring-brand-teal-100', iconColor: 'text-brand-teal-600' },
  { label: 'Run',         Icon: Rocket,            bg: 'bg-green-50',      ring: 'ring-green-100',      iconColor: 'text-green-500'      },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const dotVariants = {
  hidden: { opacity: 0, scale: 0 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: i * 0.12, duration: 0.3, ease: 'easeOut' },
  }),
};

export default function ProcessSection() {
  return (
    <section id="how-we-work" className="py-24 sm:py-32 lg:py-40 bg-slate-50">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading subtitle="You shouldn't have to wait months to find out whether an idea works.">
          Use it <Highlight sweep>in days.</Highlight> Then shape it with us.
        </SectionHeading>

        <motion.ol
          className="mt-14 sm:mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {PROCESS_STEPS.map((step, index) => {
            const stage = STAGES[index];
            return (
              <motion.li
                key={step.title}
                className="relative bg-white rounded-2xl border border-slate-100 shadow-xs p-6 sm:p-7 flex flex-col cursor-default"
                variants={cardVariants}
                whileHover={{
                  y: -6,
                  boxShadow: '0 12px 32px -8px rgba(0,0,0,0.10)',
                  transition: { duration: 0.25, ease: 'easeOut' },
                }}
              >
                {/* Connector dots on desktop */}
                {index < PROCESS_STEPS.length - 1 && (
                  <span className="hidden lg:flex items-center gap-1 absolute -right-3 top-10 z-10" aria-hidden="true">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-brand-teal-300"
                        style={{ opacity: 1 - i * 0.3 }}
                        variants={dotVariants}
                        custom={i}
                      />
                    ))}
                  </span>
                )}

                {/* Icon visual */}
                <motion.div
                  className={`w-16 h-16 rounded-2xl ${stage.bg} ring-1 ${stage.ring} flex items-center justify-center mb-5`}
                  whileHover={{
                    scale: 1.12,
                    transition: { type: 'spring', stiffness: 300, damping: 18 },
                  }}
                >
                  <stage.Icon className={`w-7 h-7 ${stage.iconColor}`} strokeWidth={1.75} />
                </motion.div>

                {/* Stage label + step number */}
                <span className="inline-flex items-center gap-1.5 mb-3">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-brand-teal-500 text-white text-[10px] font-bold shrink-0">
                    {index + 1}
                  </span>
                  <span className="text-xs font-semibold text-brand-teal-600 tracking-wide uppercase">
                    {stage.label}
                  </span>
                </span>

                <h3 className="text-lg font-bold text-brand-blue-900 leading-snug">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed flex-1">
                  {step.description}
                </p>

                {/* Plain-language definition */}
                <p className="mt-4 pt-4 border-t border-slate-100 text-xs font-medium text-brand-teal-600 leading-snug">
                  {step.example}
                </p>
              </motion.li>
            );
          })}
        </motion.ol>
      </div>
    </section>
  );
}
