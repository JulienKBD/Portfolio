'use client'

import { Separator } from '@/components/ui/separator'
import { Github, Linkedin, Mail } from 'lucide-react'
import { useLang } from '@/lib/lang'

export default function Footer() {
  const { t } = useLang()
  return (
    <footer className="relative py-12 border-t border-border">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="text-sm font-bold text-text-primary">
              Julien<span className="text-cyber-cyan">.</span>dev
            </span>
            <Separator
              orientation="vertical"
              className="h-4 hidden md:block"
            />
            <span className="text-xs text-text-muted">
              © {new Date().getFullYear()} {t('footer.rights')}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/JulienKBD"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-text-muted hover:text-cyber-cyan transition-colors duration-300"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/julien-k-bidi-3339402a9"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-text-muted hover:text-cyber-cyan transition-colors duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="mailto:julien.kbidi@epitech.eu"
              className="p-2 text-text-muted hover:text-cyber-cyan transition-colors duration-300"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
