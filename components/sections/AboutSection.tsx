'use client'

import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { RESUME_DATA } from '@/lib/utils'

const STATS = [
  { value: '5.5', label: 'Years of experience' },
  { value: '3', label: 'Engineers mentored' },
  { value: '2', label: 'Product domains' },
]

export function AboutSection() {
  return (
    <section id="about" className="section-padding relative">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          label="// profile"
          title="A little about me"
          subtitle="Engineering experience grounded in production systems and practical problem solving"
        />

        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-6 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="rounded-3xl border border-white/10 bg-slate-950/65 p-6 md:p-8"
          >
            <p className="text-slate-300 leading-7">{RESUME_DATA.summary}</p>
            <div className="mt-7 flex flex-wrap gap-2">
              {['Scalable APIs', 'Microservices', 'CQRS', 'Event-driven systems', 'SQL optimization', 'React.js'].map((tag) => (
                <span key={tag} className="rounded-full border border-neon-blue/15 bg-neon-blue/[0.04] px-3 py-1.5 text-xs text-slate-300">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
            {STATS.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.05, ease: 'easeOut' }}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.025] px-5 py-4"
              >
                <span className="font-display text-3xl font-bold text-neon-blue">{stat.value}</span>
                <span className="text-sm text-slate-400">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
