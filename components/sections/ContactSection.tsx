'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Mail, Github, Linkedin, ArrowUpRight } from 'lucide-react'
import SectionHeading from '@/components/shared/SectionHeading'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import MagneticButton from '@/components/shared/MagneticButton'
import { useLang } from '@/lib/lang'

const socials = [
  {
    name: 'GitHub',
    icon: Github,
    href: 'https://github.com/JulienKBD',
    label: '@JulienKBD',
  },
  {
    name: 'LinkedIn',
    icon: Linkedin,
    href: 'https://www.linkedin.com/in/julien-k-bidi-3339402a9',
    label: 'Julien K/BIDI',
  },
  {
    name: 'Email',
    icon: Mail,
    href: 'mailto:julien.kbidi@epitech.eu',
    label: 'julien.kbidi@epitech.eu',
  },
]

export default function ContactSection() {
  const { t } = useLang()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
  }

  return (
    <section id="contact" className="relative py-32">
      <div className="absolute inset-0 cyber-grid-bg opacity-20" />

      <div className="relative max-w-5xl mx-auto px-6">
        <SectionHeading
          label={t('contact.label')}
          title={t('contact.title')}
          description={t('contact.description')}
        />

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-text-primary mb-4">
                {t('contact.heading')}
              </h3>
              <p className="text-text-secondary leading-relaxed">
                {t('contact.text')}
              </p>
            </div>

            <div className="space-y-4">
              {socials.map((social, i) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="group flex items-center gap-4 p-4 rounded-xl bg-surface/50 border border-border hover:border-cyber-cyan/20 transition-all duration-500"
                >
                  <div className="p-2.5 rounded-lg bg-surface-light border border-border text-text-muted group-hover:text-cyber-cyan group-hover:border-cyber-cyan/20 transition-colors">
                    <social.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-text-primary">
                      {social.name}
                    </div>
                    <div className="text-xs text-text-muted">
                      {social.label}
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-text-muted group-hover:text-cyber-cyan transition-colors" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-text-secondary">
                  {t('contact.form.name')}
                </label>
                <Input
                  placeholder={t('contact.form.name.placeholder')}
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-text-secondary">
                  {t('contact.form.email')}
                </label>
                <Input
                  type="email"
                  placeholder={t('contact.form.email.placeholder')}
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-text-secondary">
                  {t('contact.form.message')}
                </label>
                <Textarea
                  placeholder={t('contact.form.message.placeholder')}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                />
              </div>
              <MagneticButton className="w-full">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full group"
                >
                  {t('contact.form.send')}
                  <Send className="ml-2 w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Button>
              </MagneticButton>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
