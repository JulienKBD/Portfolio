'use client'

import Image from "next/image"
import { motion } from 'framer-motion'
import { Code2, Shield, Cpu, Rocket } from 'lucide-react'
import SectionHeading from '@/components/shared/SectionHeading'
import { useLang } from '@/lib/lang'

export default function AboutSection() {
  const { t } = useLang()

  const highlights = [
    {
      icon: Code2,
      label: t('about.highlight.fullstack'),
      desc: t('about.highlight.fullstack.desc'),
    },
    {
      icon: Shield,
      label: t('about.highlight.security'),
      desc: t('about.highlight.security.desc'),
    },
    {
      icon: Cpu,
      label: t('about.highlight.systems'),
      desc: t('about.highlight.systems.desc'),
    },
    {
      icon: Rocket,
      label: t('about.highlight.product'),
      desc: t('about.highlight.product.desc'),
    },
  ]

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      {/* Subtle grid background */}
      <div className="absolute inset-0 cyber-grid-bg opacity-30" />

      <div className="relative max-w-6xl mx-auto px-6">
        <SectionHeading
          label={t('about.label')}
          title={t('about.title')}
          description={t('about.description')}
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex justify-center mb-16"
        >
          <div className="group relative">
            {/* Animated glow ring */}
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-cyan opacity-20 blur-lg group-hover:opacity-40 transition-opacity duration-700 animate-pulse" />

            {/* Card */}
            <div className="relative p-2 rounded-2xl bg-gradient-to-br from-cyber-cyan/20 via-transparent to-cyber-purple/20 border border-border group-hover:border-cyber-cyan/30 transition-all duration-500">
              <div className="overflow-hidden rounded-xl bg-surface/80 backdrop-blur-sm p-6">
                <Image
                  src="/JulienKBD.png"
                  alt="Me"
                  width={280}
                  height={280}
                  priority
                  style={{ width: 'auto', height: 'auto' }}
                  className="object-contain rounded-lg drop-shadow-[0_0_15px_rgba(0,255,255,0.15)] group-hover:drop-shadow-[0_0_25px_rgba(0,255,255,0.25)] transition-all duration-700 group-hover:scale-[1.02]"
                />
              </div>
            </div>

            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyber-cyan/40 rounded-tl-lg" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyber-purple/40 rounded-tr-lg" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyber-purple/40 rounded-bl-lg" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyber-cyan/40 rounded-br-lg" />
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <p className="text-text-secondary text-lg leading-relaxed">
              {t('about.p1.pre')}
              <span className="text-text-primary font-medium">
                {t('about.p1.role')}
              </span>
              {t('about.p1.mid')}
              <span className="text-cyber-cyan">{t('about.p1.excellence')}</span>
              {t('about.p1.and')}
              <span className="text-cyber-purple">
                {t('about.p1.creative')}
              </span>
              .
            </p>
            <p className="text-text-secondary text-lg leading-relaxed">
              {t('about.p2.pre')}
              <span className="text-text-primary font-medium">{t('about.p2.school')}</span>
              {t('about.p2.post')}
            </p>
            <p className="text-text-secondary text-lg leading-relaxed">
              {t('about.p3')}
            </p>
          </motion.div>

          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-4"
          >
            {highlights.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="group flex items-start gap-4 p-4 rounded-xl bg-surface/50 border border-border hover:border-cyber-cyan/20 transition-all duration-500 hover:bg-surface"
              >
                <div className="p-2.5 rounded-lg bg-cyber-cyan/5 border border-cyber-cyan/10 text-cyber-cyan group-hover:bg-cyber-cyan/10 transition-colors">
                  <item.icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-text-primary font-semibold mb-1">
                    {item.label}
                  </h3>
                  <p className="text-text-muted text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-3 pt-4">
              {[
                { value: '15+', label: t('about.stat.projects') },
                { value: '20+', label: t('about.stat.technologies') },
                { value: '3+', label: t('about.stat.years') },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                  className="text-center p-4 rounded-xl bg-surface border border-border"
                >
                  <div className="text-2xl font-bold text-cyber-cyan">
                    {stat.value}
                  </div>
                  <div className="text-xs text-text-muted mt-1">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
