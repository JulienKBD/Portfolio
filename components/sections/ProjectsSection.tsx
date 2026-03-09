'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react'
import SectionHeading from '@/components/shared/SectionHeading'
import GlowCard from '@/components/shared/GlowCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useLang } from '@/lib/lang'

export default function ProjectsSection() {
  const { t } = useLang()

  const projects = [
    // {
    //   name: 'PhishNet',
    //   description: t('projects.phishnet.desc'),
    //   stack: ['Python', 'Next.js', 'TensorFlow', 'PostgreSQL', 'Docker'],
    //   github: 'https://github.com',
    //   demo: 'https://demo.com',
    //   category: 'Cybersecurity',
    //   accentDot: 'bg-cyber-cyan',
    //   accentText: 'text-cyber-cyan',
    //   badgeVariant: 'default' as const,
    //   glowColor: 'rgba(0, 240, 255, 0.1)',
    //   hoverBorder: 'hover:border-cyber-cyan/30',
    // },
    {
      name: 'MiddleCloud',
      description: t('projects.middlecloud.desc'),
      stack: ['Go', 'Rust', 'Web Interface', 'Docker', 'AES-256'],
      // github: 'https://github.com',
      // demo: 'https://demo.com',
      category: 'Cybersecurity / SaaS',
      accentDot: 'bg-cyber-purple',
      accentText: 'text-cyber-purple',
      badgeVariant: 'purple' as const,
      glowColor: 'rgba(139, 92, 246, 0.1)',
      hoverBorder: 'hover:border-cyber-purple/30',
    },
    {
      name: 'EpiStock',
      description: t('projects.epistock.desc'),
      stack: ['Nest.js', 'React', 'PostgreSQL', 'Prisma'],
      // github: 'https://github.com',
      // demo: 'https://demo.com',
      category: 'Internal Tool / Inventory Management',
      accentDot: 'bg-cyber-blue',
      accentText: 'text-cyber-blue',
      badgeVariant: 'blue' as const,
      glowColor: 'rgba(0, 102, 255, 0.1)',
      hoverBorder: 'hover:border-cyber-blue/30',
    },
    {
      name: 'Cliiink Réunion',
      description: t('projects.cliiink.desc'),
      stack: ['Node.js', 'Next.js', 'MySQL', 'OVH'],
      github: 'https://github.com/JulienKBD/CliiinkRE_frontend',
      demo: 'https://cliiinkreunion.re/',
      category: 'Sustainability / Civic Tech',
      accentDot: 'bg-cyber-green',
      accentText: 'text-cyber-green',
      badgeVariant: 'green' as const,
      glowColor: 'rgba(34, 197, 94, 0.1)',
      hoverBorder: 'hover:border-cyber-green/30',
    },
  ]

  return (
    <section id="projects" className="relative py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          label={t('projects.label')}
          title={t('projects.title')}
          description={t('projects.description')}
        />

        <div className="grid gap-6 lg:gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
            >
              <GlowCard
                glowColor={project.glowColor}
                className={`group ${project.hoverBorder} transition-all duration-500`}
              >
                <div className="p-6 md:p-8">
                  <div className="flex flex-col md:flex-row md:items-start gap-6">
                    {/* Project preview placeholder */}
                    <div className="relative w-full md:w-64 h-40 md:h-48 rounded-lg bg-surface-light border border-border flex items-center justify-center flex-shrink-0 overflow-hidden">
                      <div className="text-center relative z-10">
                        <div
                          className={`text-4xl font-bold ${project.accentText} mb-2`}
                        >
                          {project.name.charAt(0)}
                        </div>
                        <div className="text-xs text-text-muted font-mono">
                          {project.category}
                        </div>
                      </div>
                      {/* Decorative grid */}
                      <div className="absolute inset-0 cyber-grid-bg opacity-30" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 space-y-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <span
                              className={`w-2 h-2 rounded-full ${project.accentDot}`}
                            />
                            <span className="text-xs font-mono text-text-muted uppercase tracking-wider">
                              {project.category}
                            </span>
                          </div>
                          <h3 className="text-2xl font-bold text-text-primary group-hover:text-cyber-cyan transition-colors">
                            {project.name}
                          </h3>
                        </div>
                        <ArrowUpRight
                          className={`w-5 h-5 ${project.accentText} opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 flex-shrink-0`}
                        />
                      </div>

                      <p className="text-text-secondary leading-relaxed">
                        {project.description}
                      </p>

                      {/* Stack badges */}
                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <Badge
                            key={tech}
                            variant={project.badgeVariant}
                            className="text-xs"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>

                      {/* Links */}
                      <div className="flex items-center gap-3 pt-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="gap-2"
                          asChild
                        >
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Github className="w-4 h-4" />
                            {t('projects.code')}
                          </a>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="gap-2"
                          asChild
                        >
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="w-4 h-4" />
                            {t('projects.demo')}
                          </a>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
