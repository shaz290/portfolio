'use client'

import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function ProjectsSection() {
  const projects = [
    {
      name: 'Penny Wise',
      type: 'Personal finance',
      description: 'A personal finance project exploring a simple, approachable way to manage everyday money.',
      url: 'https://pennywise-eqw.pages.dev/',
      action: 'Open Penny Wise',
      apkUrl: 'https://drive.google.com/drive/folders/1VsXaxgvU2DHT7veVDbPwehW_RbbQ2h5A',
    },
    {
      name: 'Ahsan Prompt',
      type: 'Prompt sharing platform',
      description: 'The owner shares edited images with the prompts behind them. Visitors can download a prompt and use it to create their own images. More than 10,000 users have used the project.',
      url: 'https://ahsan-prompt.pages.dev/',
      action: 'Open Ahsan Prompt',
    },
    {
      name: 'Latest Movies & Series',
      type: 'Movie & web series discovery',
      description: 'Built with React, Redux, JSX, and SCSS, this site features the latest movie and web series releases with IMDb ratings. Open a title to read its description and watch the trailer on YouTube.',
      url: 'https://react-redux-learn.vercel.app/',
      action: 'Browse movies & series',
    },
  ]

  return (
    <section id="projects" className="section-padding relative">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          label="// recent.work"
          title="Personal projects"
          subtitle="Things I have been building and sharing outside of work"
        />

        <div className="grid sm:grid-cols-2 gap-4 md:gap-5">
          {projects.map((project, index) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.06, ease: 'easeOut' }}
              whileHover={{
                y: -4,
                borderColor: 'rgba(0,212,255,0.32)',
                boxShadow: '0 20px 50px rgba(0,212,255,0.08)',
                transition: { duration: 0.22, ease: 'easeOut' },
              }}
              whileTap={{ scale: 0.995 }}
              className="flex flex-col rounded-3xl border border-white/10 bg-slate-950/70 p-6 md:p-8"
            >
              <p className="font-mono text-xs tracking-widest text-neon-blue uppercase mb-3">
                {project.type}
              </p>
              <h3 className="font-display text-2xl font-bold text-white mb-3">
                <a href={project.url} className="hover:text-neon-blue transition-colors">
                  {project.name}
                </a>
              </h3>
              <p className="text-slate-300 leading-relaxed flex-1">
                {project.description}
              </p>
              <a
                href={project.url}
                aria-label={project.action}
                className="inline-flex items-center gap-2 self-start mt-7 px-4 py-2.5 rounded-xl border border-neon-blue/30 text-neon-blue hover:border-neon-blue hover:bg-neon-blue/10 transition-colors text-sm font-semibold"
              >
                {project.action} <span aria-hidden="true">↗</span>
              </a>
              {'apkUrl' in project && (
                <a
                  href={project.apkUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Download Penny Wise Android APK"
                  className="inline-flex items-center gap-2 self-start mt-3 px-4 py-2.5 rounded-xl border border-white/15 text-slate-200 hover:border-neon-blue/50 hover:text-neon-blue transition-colors text-sm font-semibold"
                >
                  Android APK <span aria-hidden="true">↗</span>
                </a>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
