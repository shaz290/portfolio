'use client'

import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { RESUME_DATA } from '@/lib/utils'

const SKILL_GROUPS = [
  { title: 'Backend & APIs', skills: RESUME_DATA.skills.backend },
  { title: 'Languages', skills: RESUME_DATA.skills.languages },
  { title: 'Databases', skills: RESUME_DATA.skills.database },
  { title: 'Frontend', skills: RESUME_DATA.skills.frontend },
  { title: 'Messaging', skills: RESUME_DATA.skills.messaging },
]

export function SkillsSection() {
  return (
    <section id="skills" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          label="// technical toolkit"
          title="Skills & technologies"
          subtitle="The tools I use to design, build, integrate, and support production applications"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SKILL_GROUPS.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: index * 0.05, ease: 'easeOut' }}
              whileHover={{
                y: -3,
                borderColor: 'rgba(0,212,255,0.3)',
                transition: { duration: 0.2, ease: 'easeOut' },
              }}
              className="rounded-2xl border border-white/10 bg-slate-950/65 p-5 md:p-6"
            >
              <h3 className="text-sm font-semibold text-white mb-4">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill.name} className="rounded-lg bg-white/[0.05] px-3 py-2 text-xs text-slate-300 transition-colors hover:bg-neon-blue/10 hover:text-white">
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: 0.2, ease: 'easeOut' }}
            className="rounded-2xl border border-white/10 bg-slate-950/65 p-5 md:p-6"
          >
            <h3 className="text-sm font-semibold text-white mb-4">Engineering practices</h3>
            <div className="flex flex-wrap gap-2">
              {['Microservices', 'CQRS', 'REST API design', 'Production support', 'Unit testing', 'Code review'].map((skill) => (
                <span key={skill} className="rounded-lg bg-white/[0.05] px-3 py-2 text-xs text-slate-300">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
