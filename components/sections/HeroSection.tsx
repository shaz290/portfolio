'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { RESUME_DATA } from '@/lib/utils'

const HIGHLIGHTS = [
  'C#',
  'ASP.NET Core',
  '.NET 5 / 6 / 8 / 10',
  'SQL Server',
  'Apache Kafka',
  'React.js',
]

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="hero"
      className="relative flex items-center overflow-hidden px-5 pt-28 pb-14 sm:px-6 sm:py-24 lg:min-h-[86vh] lg:px-12 lg:py-28 grid-bg"
    >
      <motion.div
        aria-hidden="true"
        className="absolute -top-32 -right-24 w-[30rem] h-[30rem] rounded-full bg-neon-blue/10 blur-[120px] pointer-events-none"
        animate={prefersReducedMotion ? undefined : { x: [0, 18, 0], y: [0, -12, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute -bottom-40 left-0 w-[28rem] h-[28rem] rounded-full bg-neon-purple/10 blur-[130px] pointer-events-none"
        animate={prefersReducedMotion ? undefined : { x: [0, -14, 0], y: [0, 10, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      />

      <div className="relative z-10 max-w-6xl w-full mx-auto grid lg:grid-cols-[1.15fr_0.85fr] items-center gap-9 sm:gap-12 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-green-400/20 bg-green-400/5 px-3.5 py-2 mb-7">
            <motion.span
              className="w-2 h-2 rounded-full bg-green-400"
              animate={prefersReducedMotion ? undefined : { opacity: [1, 0.5, 1], scale: [1, 1.12, 1] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <span className="text-xs font-medium text-slate-300">Open to opportunities</span>
          </div>

          <p className="font-mono text-sm text-neon-blue mb-3">FULL STACK .NET DEVELOPER</p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.05]">
            MD Shaz <span className="text-gradient">Ahmed</span>
          </h1>
          <p className="mt-6 text-slate-300 text-lg md:text-xl leading-relaxed max-w-2xl">
            I build dependable healthcare and enterprise software, from ASP.NET Core services and data layers to React interfaces.
          </p>
          <p className="mt-4 text-slate-400 leading-relaxed max-w-2xl">
            5.5 years of experience across full stack development, API design, microservices, and event-driven systems.
          </p>

          <div className="flex flex-col sm:flex-row items-start gap-3 mt-8">
            <a
              href="/Md_Shaz_Ahmed_DotNet_Full_Stack_Developer.pdf"
              download
              className="inline-flex items-center justify-center rounded-xl bg-neon-blue px-5 py-3 text-sm font-bold text-dark-base hover:bg-cyan-200 transition-colors"
            >
              Download résumé <span className="ml-2" aria-hidden="true">↓</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-xl border border-slate-600 px-5 py-3 text-sm font-semibold text-slate-200 hover:border-neon-blue/60 hover:text-white transition-colors"
            >
              Contact me
            </a>
          </div>

          <a href="#experience" className="inline-flex items-center gap-2 mt-5 text-sm text-slate-400 hover:text-neon-blue transition-colors">
            View experience <span aria-hidden="true">↓</span>
          </a>

          <div className="flex items-center gap-5 mt-7 text-sm">
            <a className="text-slate-400 hover:text-neon-blue transition-colors" href={RESUME_DATA.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a className="text-slate-400 hover:text-neon-blue transition-colors" href={RESUME_DATA.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a className="text-slate-400 hover:text-neon-blue transition-colors" href={`mailto:${RESUME_DATA.email}`}>Email</a>
          </div>
        </motion.div>

        <motion.aside
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1, ease: 'easeOut' }}
          aria-label="Professional snapshot"
          whileHover={{
            y: -3,
            borderColor: 'rgba(0,212,255,0.24)',
            boxShadow: '0 22px 55px rgba(0,212,255,0.08)',
            transition: { duration: 0.22, ease: 'easeOut' },
          }}
          className="rounded-3xl border border-white/10 bg-slate-950/80 p-6 md:p-8 shadow-2xl shadow-black/30"
        >
          <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <p className="font-mono text-xs tracking-widest text-slate-500 uppercase">Professional snapshot</p>
              <p className="mt-2 text-white font-semibold">Software Engineer</p>
              <p className="text-sm text-slate-400">Grasko Solution · Bengaluru, India</p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-3xl font-bold font-display text-white">5.5</p>
              <p className="text-xs text-slate-500">years</p>
            </div>
          </div>

          <div className="pt-6">
            <p className="font-mono text-xs tracking-widest text-slate-500 uppercase mb-4">Core technologies</p>
            <div className="flex flex-wrap gap-2">
              {HIGHLIGHTS.map((skill) => (
                <span key={skill} className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-300 transition-colors hover:border-neon-blue/30 hover:text-white">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-7 rounded-2xl border border-neon-blue/15 bg-neon-blue/[0.04] p-4">
            <p className="text-sm text-slate-300 leading-relaxed">
              Backend-focused engineer with hands-on React.js experience and a track record in production healthcare platforms.
            </p>
          </div>
        </motion.aside>
      </div>
    </section>
  )
}
