'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Shield, Terminal, Network, Lock, Zap } from 'lucide-react'
import SectionHeading from '@/components/shared/SectionHeading'
import { useLang } from '@/lib/lang'

export default function CyberSection() {
  const { t } = useLang()
  const [visibleLines, setVisibleLines] = useState(0)

  const stats = [
    {
      icon: Terminal,
      label: t('cyber.stat.projects'),
      value: '15+',
      color: 'text-cyber-cyan',
    },
    {
      icon: Zap,
      label: t('cyber.stat.tech'),
      value: '20+',
      color: 'text-cyber-purple',
    },
    {
      icon: Shield,
      label: t('cyber.stat.security'),
      value: 'OWASP',
      color: 'text-cyber-green',
    },
    {
      icon: Network,
      label: t('cyber.stat.systems'),
      value: 'Low-Level',
      color: 'text-cyber-magenta',
    },
  ]

  const terminalLines = [
    { prompt: true, text: 'nmap -sV --script=vuln target.local' },
    { prompt: false, text: 'Starting Nmap 7.94 scan...' },
    { prompt: false, text: 'PORT    STATE  SERVICE   VERSION' },
    { prompt: false, text: '22/tcp  open   ssh       OpenSSH 8.9' },
    { prompt: false, text: '443/tcp open   https     nginx 1.24' },
    { prompt: false, text: '8080/tcp open  http-proxy  -' },
    { prompt: false, text: '' },
    { prompt: false, text: '[+] No critical vulnerabilities found' },
    { prompt: false, text: '[+] All services up to date' },
    { prompt: true, text: 'echo "Security is not a product, but a process"' },
    {
      prompt: false,
      text: 'Security is not a product, but a process',
    },
    { prompt: true, text: '' },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleLines((prev) => {
        if (prev >= terminalLines.length) return 0
        return prev + 1
      })
    }, 500)

    return () => clearInterval(interval)
  }, [])

  return (
    <section id="cyber" className="relative py-32 overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyber-cyan/[0.02] to-transparent" />

      <div className="relative max-w-6xl mx-auto px-6">
        <SectionHeading
          label={t('cyber.label')}
          title={t('cyber.title')}
          description={t('cyber.description')}
        />

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Terminal */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-xl overflow-hidden border border-border bg-[#0a0a0f]"
          >
            {/* Terminal header */}
            <div className="flex items-center gap-2 px-4 py-3 bg-surface border-b border-border">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
              </div>
              <span className="ml-3 text-xs font-mono text-text-muted">
                julien@kali:~/security
              </span>
            </div>

            {/* Terminal body */}
            <div className="p-4 font-mono text-xs leading-6 h-[340px] overflow-hidden">
              {terminalLines.slice(0, visibleLines).map((line, i) => (
                <div key={i} className="flex">
                  {line.prompt ? (
                    <>
                      <span className="text-cyber-green mr-1">➜</span>
                      <span className="text-cyber-cyan mr-2">~</span>
                      <span className="text-text-secondary">{line.text}</span>
                      {i === visibleLines - 1 && line.text === '' && (
                        <span className="animate-pulse text-cyber-green">
                          ▊
                        </span>
                      )}
                    </>
                  ) : (
                    <span
                      className={`${
                        line.text.startsWith('[+]')
                          ? 'text-cyber-green'
                          : line.text.startsWith('PORT')
                          ? 'text-text-primary font-semibold'
                          : 'text-text-muted'
                      }`}
                    >
                      {line.text}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Stats grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-4"
          >
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="group p-6 rounded-xl bg-surface/50 border border-border hover:border-cyber-cyan/15 transition-all duration-500 flex flex-col items-center text-center"
                >
                  <div
                    className={`p-3 rounded-lg bg-surface-light border border-border mb-4 ${stat.color} group-hover:scale-110 transition-transform duration-300`}
                  >
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <div className="text-2xl font-bold text-text-primary mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-text-muted font-mono">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTF badge */}
            {/* <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="p-6 rounded-xl bg-surface/50 border border-border hover:border-cyber-green/15 transition-all duration-500 flex items-center gap-4"
            >
              <div className="p-3 rounded-lg bg-cyber-green/5 border border-cyber-green/15 flex-shrink-0">
                <Lock className="w-6 h-6 text-cyber-green" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-text-primary mb-1">
                  {t('cyber.ctf.title')}
                </h4>
                <p className="text-xs text-text-muted leading-relaxed">
                  {t('cyber.ctf.desc')}
                </p>
              </div>
            </motion.div> */}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
