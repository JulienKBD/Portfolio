'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ExternalLink, Send } from 'lucide-react'
import dynamic from 'next/dynamic'
import MagneticButton from '@/components/shared/MagneticButton'
import { Button } from '@/components/ui/button'
import { useLang } from '@/lib/lang'

const HeroScene = dynamic(() => import('@/components/three/HeroScene'), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-background" />,
})

export default function HeroSection() {
  const { t } = useLang()
  const titles = [
    t('hero.title.0'),
    t('hero.title.1'),
    t('hero.title.2'),
    t('hero.title.3'),
  ]
  const [titleIndex, setTitleIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentTitle = titles[titleIndex]
    let timeout: NodeJS.Timeout

    if (!isDeleting) {
      if (displayText.length < currentTitle.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentTitle.slice(0, displayText.length + 1))
        }, 80)
      } else {
        timeout = setTimeout(() => setIsDeleting(true), 2000)
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1))
        }, 40)
      } else {
        setIsDeleting(false)
        setTitleIndex((prev) => (prev + 1) % titles.length)
      }
    }

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, titleIndex])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Three.js Background */}
      <HeroScene />

      {/* Gradient overlays for depth */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-background/40 via-transparent to-background pointer-events-none" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-background/60 via-transparent to-background/60 pointer-events-none" />
      <div className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(6,6,10,0.4)_70%,rgba(6,6,10,0.8)_100%)] pointer-events-none" />

      {/* Scan line effect */}
      <div className="absolute inset-0 z-[2] pointer-events-none overflow-hidden">
        <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-cyber-cyan/10 to-transparent animate-scan-line" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Status indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-surface/50 backdrop-blur-sm mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-cyber-green animate-glow-pulse" />
          <span className="text-xs font-mono text-text-secondary">
            {t('hero.status')}
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-4"
        >
          <span className="text-text-primary">Julien</span>
          <span className="text-gradient-cyber ml-3">K/BIDI</span>
        </motion.h1>

        {/* Animated title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="h-10 mb-6 flex items-center justify-center"
        >
          <span className="text-xl md:text-2xl font-mono text-cyber-cyan">
            {displayText}
            <span className="animate-pulse ml-0.5 text-cyber-cyan">|</span>
          </span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          {t('hero.tagline')}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <MagneticButton>
            <Button size="lg" variant="primary" className="group" asChild>
              <a href="#projects">
                {t('hero.cta.projects')}
                <ExternalLink className="ml-2 w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </Button>
          </MagneticButton>
          <MagneticButton>
            <Button size="lg" variant="default" className="group" asChild>
              <a href="#contact">
                {t('hero.cta.contact')}
                <Send className="ml-2 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </Button>
          </MagneticButton>
        </motion.div>

        {/* Terminal snippet - desktop only */}
        {/* <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="hidden lg:block absolute bottom-100 right-0"
        >
          <div className="bg-surface/80 backdrop-blur-xl border border-border rounded-lg p-4 font-mono text-xs text-text-muted max-w-xs">
            <div className="flex items-center gap-1.5 mb-3">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
              <div className="w-2.5 h-2.5 rounded-full bg-cyber-green/60" />
              <span className="ml-2 text-text-muted/50">terminal</span>
            </div>
            <div className="space-y-1.5 text-left">
              <p>
                <span className="text-cyber-green">➜</span>{' '}
                <span className="text-cyber-cyan">~</span> whoami
              </p>
              <p className="text-text-secondary pl-0">
                julien - software engineer
              </p>
              <p>
                <span className="text-cyber-green">➜</span>{' '}
                <span className="text-cyber-cyan">~</span> cat stack.txt
              </p>
              <p className="text-text-secondary pl-0">
                next.js | go | rust | cyber
              </p>
              <p>
                <span className="text-cyber-green">➜</span>{' '}
                <span className="text-cyber-cyan">~</span>{' '}
                <span className="animate-pulse">▊</span>
              </p>
            </div>
          </div>
        </motion.div> */}
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs font-mono text-text-muted tracking-widest uppercase">
            {t('hero.scroll')}
          </span>
          <ArrowDown className="w-4 h-4 text-text-muted" />
        </motion.div>
      </motion.div>
    </section>
  )
}
