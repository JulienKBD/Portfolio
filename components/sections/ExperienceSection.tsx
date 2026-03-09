'use client'

import { motion } from 'framer-motion'
import SectionHeading from '@/components/shared/SectionHeading'
import { useLang } from '@/lib/lang'

export default function ExperienceSection() {
  const { t } = useLang()

  const timeline = [
    {
      year: '2022',
      title: t('experience.2022.title'),
      description: t('experience.2022.desc'),
      tags: ['C', 'C++', 'Unix', 'Algorithms'],
    },
    {
      year: '2023',
      title: t('experience.2023.title'),
      description: t('experience.2023.desc'),
      tags: ['React', 'Node.js', 'MySQL', 'TypeScript'],
    },
    {
      year: '2024',
      title: t('experience.2024.title'),
      description: t('experience.2024.desc'),
      tags: ['CTF', 'OWASP', 'Pentesting', 'Network Security'],
    },
    {
      year: '2025',
      title: t('experience.2025.title'),
      description: t('experience.2025.desc'),
      tags: ['SaaS', 'Go', 'Cloud', 'Architecture'],
    },
    {
      year: '2026',
      title: t('experience.2026.title'),
      description: t('experience.2026.desc'),
      tags: ['Rust', 'Kubernetes', 'AI', 'Innovation'],
    },
  ]

  return (
    <section id="experience" className="relative py-32">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeading
          label={t('experience.label')}
          title={t('experience.title')}
          description={t('experience.description')}
        />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[19px] md:left-1/2 md:-translate-x-px top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyber-cyan/30 via-cyber-purple/20 to-transparent" />

          <div className="space-y-12">
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`relative flex items-start gap-8 ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Dot on timeline */}
                <div className="absolute left-[15px] md:left-1/2 md:-translate-x-1/2 w-[10px] h-[10px] rounded-full bg-cyber-cyan border-2 border-background z-10 mt-7 shadow-[0_0_10px_rgba(0,240,255,0.3)]" />

                {/* Content card */}
                <div
                  className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${
                    i % 2 === 0 ? 'md:pr-8' : 'md:pl-8'
                  }`}
                >
                  <div className="p-6 rounded-xl bg-surface/50 border border-border hover:border-cyber-cyan/15 transition-all duration-500 group">
                    <span className="inline-block px-2.5 py-0.5 text-xs font-mono font-semibold text-cyber-cyan bg-cyber-cyan/10 rounded-md mb-3">
                      {item.year}
                    </span>
                    <h3 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-cyber-cyan transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-text-secondary text-sm leading-relaxed mb-4">
                      {item.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 text-[10px] font-mono text-text-muted bg-surface-light border border-border rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
