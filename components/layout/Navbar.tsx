'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useLang } from '@/lib/lang'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const { locale, toggle, t } = useLang()

  const navLinks = [
    { name: t('nav.about'), href: '#about' },
    { name: t('nav.projects'), href: '#projects' },
    { name: t('nav.skills'), href: '#skills' },
    { name: t('nav.experience'), href: '#experience' },
    { name: t('nav.contact'), href: '#contact' },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-background/80 backdrop-blur-xl border-b border-border/50'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo + Lang toggle */}
        <div className="flex items-center gap-3">
          <a href="#" className="relative group">
            <span className="text-lg font-bold text-text-primary tracking-tight">
              Julien
              <span className="text-cyber-cyan">.</span>
              <span className="text-text-muted font-normal">dev</span>
            </span>
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-cyber-cyan transition-all duration-300 group-hover:w-full" />
          </a>

          {/* Language toggle */}
          <button
            onClick={toggle}
            className="relative flex items-center h-7 w-14 rounded-full border border-border bg-surface-light hover:border-cyber-cyan/30 transition-all duration-300 overflow-hidden group"
            aria-label="Toggle language"
          >
            <span
              className={`absolute left-[3px] top-[3px] h-[22px] w-[22px] rounded-full bg-cyber-cyan/15 border border-cyber-cyan/30 transition-transform duration-300 ${
                locale === 'fr' ? 'translate-x-[24px]' : 'translate-x-0'
              }`}
            />
            <span
              className={`relative z-10 w-1/2 text-center text-[10px] font-mono font-bold transition-colors duration-300 ${
                locale === 'en' ? 'text-cyber-cyan' : 'text-text-muted'
              }`}
            >
              EN
            </span>
            <span
              className={`relative z-10 w-1/2 text-center text-[10px] font-mono font-bold transition-colors duration-300 ${
                locale === 'fr' ? 'text-cyber-cyan' : 'text-text-muted'
              }`}
            >
              FR
            </span>
          </button>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-4 py-2 text-sm text-text-secondary hover:text-cyber-cyan transition-colors duration-300 relative group"
            >
              {link.name}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-cyber-cyan/50 transition-all duration-300 group-hover:w-3/4" />
            </a>
          ))}
          <a
            href="#contact"
            className="ml-4 px-5 py-2 text-sm font-medium text-cyber-cyan border border-cyber-cyan/30 rounded-lg hover:bg-cyber-cyan/10 hover:border-cyber-cyan/50 transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,240,255,0.1)]"
          >
            {t('nav.cta')}
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="md:hidden p-2 text-text-secondary hover:text-text-primary transition-colors"
          aria-label="Toggle menu"
        >
          {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-surface/95 backdrop-blur-xl border-b border-border overflow-hidden"
          >
            <div className="px-6 py-4 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileOpen(false)}
                  className="block px-4 py-3 text-sm text-text-secondary hover:text-cyber-cyan hover:bg-surface-light rounded-lg transition-all duration-300"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsMobileOpen(false)}
                className="block px-4 py-3 text-sm text-cyber-cyan font-medium"
              >
                {t('nav.cta')} →
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
