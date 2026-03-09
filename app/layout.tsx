import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import SmoothScroll from '@/components/layout/SmoothScroll'
import Navbar from '@/components/layout/Navbar'
import Providers from '@/components/layout/Providers'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
})

export const metadata: Metadata = {
  title: 'Julien | Software Engineer',
  description:
    'Full-Stack Developer, Cybersecurity Enthusiast & Systems Engineer. Building premium digital experiences with modern technology.',
  keywords: [
    'software engineer',
    'full-stack developer',
    'cybersecurity',
    'portfolio',
    'next.js',
    'react',
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans overflow-x-hidden">
        <Providers>
          <SmoothScroll>
            <Navbar />
            {children}
          </SmoothScroll>
        </Providers>
      </body>
    </html>
  )
}
