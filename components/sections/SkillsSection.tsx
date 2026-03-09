'use client'

import { motion } from 'framer-motion'
import SectionHeading from '@/components/shared/SectionHeading'
import { useLang } from '@/lib/lang'

export default function SkillsSection() {
  const { t } = useLang()

  const skillCategories = [
    {
      titleKey: 'skills.frontend',
      skills: [
        'Next.js',
        'React',
        'TypeScript',
        'Tailwind CSS',
        'Framer Motion',
        'Three.js',
      ],
      dotClass: 'bg-cyber-cyan',
      titleClass: 'text-cyber-cyan',
      tagBg: 'bg-cyber-cyan/5',
      tagBorder: 'border-cyber-cyan/15',
      cardHover: 'hover:border-cyber-cyan/20',
    },
    {
      titleKey: 'skills.backend',
      skills: ['Node.js', 'Go', 'Rust', 'PostgreSQL', 'Prisma', 'REST / gRPC'],
      dotClass: 'bg-cyber-purple',
      titleClass: 'text-cyber-purple',
      tagBg: 'bg-cyber-purple/5',
      tagBorder: 'border-cyber-purple/15',
      cardHover: 'hover:border-cyber-purple/20',
    },
    {
      titleKey: 'skills.systems',
      skills: [
        'C',
        'C++',
        'Linux',
        'Shell Scripting',
        'Networking',
        'Memory Mgmt',
      ],
      dotClass: 'bg-cyber-magenta',
      titleClass: 'text-cyber-magenta',
      tagBg: 'bg-cyber-magenta/5',
      tagBorder: 'border-cyber-magenta/15',
      cardHover: 'hover:border-cyber-magenta/20',
    },
    {
      titleKey: 'skills.cybersecurity',
      skills: [
        'OWASP',
        'Pentesting',
        'CTF',
        'Network Security',
        'Cryptography',
        'Threat Analysis',
      ],
      dotClass: 'bg-cyber-green',
      titleClass: 'text-cyber-green',
      tagBg: 'bg-cyber-green/5',
      tagBorder: 'border-cyber-green/15',
      cardHover: 'hover:border-cyber-green/20',
    },
    {
      titleKey: 'skills.devops',
      skills: ['Docker', 'Git', 'CI/CD', 'Kubernetes', 'OVH', 'Vercel'],
      dotClass: 'bg-cyber-cyan',
      titleClass: 'text-cyber-cyan',
      tagBg: 'bg-cyber-cyan/5',
      tagBorder: 'border-cyber-cyan/15',
      cardHover: 'hover:border-cyber-cyan/20',
    },
  ]

  return (
    <section id="skills" className="relative py-32">
      <div className="absolute inset-0 cyber-grid-bg opacity-20" />

      <div className="relative max-w-6xl mx-auto px-6">
        <SectionHeading
          label={t('skills.label')}
          title={t('skills.title')}
          description={t('skills.description')}
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.titleKey}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: catIndex * 0.1 }}
              className={`group p-6 rounded-xl bg-surface/50 border border-border ${category.cardHover} transition-all duration-500`}
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <span
                  className={`w-2 h-2 rounded-full ${category.dotClass}`}
                />
                <h3
                  className={`text-sm font-mono font-semibold uppercase tracking-wider ${category.titleClass}`}
                >
                  {t(category.titleKey)}
                </h3>
              </div>

              {/* Skills tags */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.3,
                      delay: catIndex * 0.1 + skillIndex * 0.05,
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border ${category.tagBg} ${category.tagBorder} text-text-secondary hover:text-text-primary transition-colors cursor-default`}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
