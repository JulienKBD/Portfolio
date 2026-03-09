# 🚀 Portfolio 2026 — Julien

Personal portfolio website built with **Next.js 14**, **React Three Fiber**, and **Framer Motion**. A modern, performant, and visually immersive showcase of my work as a Software Engineer, Full-Stack Developer, and Cybersecurity Enthusiast.

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?logo=typescript)
![Three.js](https://img.shields.io/badge/Three.js-r166-black?logo=three.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss)

---

## ✨ Features

- **3D Hero Scene** — Interactive Three.js scene rendered with React Three Fiber & Drei
- **Smooth Scrolling** — Powered by Lenis for a premium scroll experience
- **Framer Motion Animations** — Fluid transitions and scroll-triggered animations
- **Bilingual (EN/FR)** — Full internationalization with context-based language switching
- **Dark Theme** — Sleek dark UI with glow effects and gradient accents
- **Responsive Design** — Fully adaptive layout across all devices
- **Magnetic Buttons** — Interactive hover effects with magnetic cursor attraction
- **Typewriter Effect** — Animated rotating titles in the hero section

## 📂 Project Structure

```
├── app/
│   ├── globals.css          # Global styles & Tailwind config
│   ├── layout.tsx           # Root layout (fonts, metadata, providers)
│   └── page.tsx             # Main page composing all sections
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx       # Navigation bar with language toggle
│   │   ├── Providers.tsx    # Context providers (language, theme)
│   │   └── SmoothScroll.tsx # Lenis smooth scroll wrapper
│   ├── sections/
│   │   ├── HeroSection.tsx       # Hero with 3D scene & typewriter
│   │   ├── AboutSection.tsx      # About me & key highlights
│   │   ├── ProjectsSection.tsx   # Featured projects showcase
│   │   ├── SkillsSection.tsx     # Tech stack & tools
│   │   ├── ExperienceSection.tsx # Professional journey timeline
│   │   ├── CyberSection.tsx      # Cybersecurity section
│   │   ├── ContactSection.tsx    # Contact form
│   │   └── Footer.tsx            # Footer
│   ├── shared/
│   │   ├── GlowCard.tsx         # Reusable glow-effect card
│   │   ├── MagneticButton.tsx   # Magnetic hover button
│   │   └── SectionHeading.tsx   # Consistent section headers
│   ├── three/
│   │   └── HeroScene.tsx        # Three.js 3D scene
│   └── ui/                     # shadcn/ui primitives
├── lib/
│   ├── lang.tsx             # i18n system (EN/FR translations)
│   └── utils.ts             # Utility functions (cn, etc.)
└── public/                  # Static assets
```

## 🛠️ Tech Stack

| Category       | Technologies                                           |
| -------------- | ------------------------------------------------------ |
| **Framework**  | Next.js 14 (App Router)                                |
| **Language**   | TypeScript 5.5                                         |
| **Styling**    | Tailwind CSS 3.4, CSS Variables                        |
| **3D**         | Three.js, React Three Fiber, Drei                      |
| **Animations** | Framer Motion 11                                       |
| **Scrolling**  | Lenis                                                  |
| **UI**         | shadcn/ui, Radix UI, Lucide Icons                      |
| **Linting**    | ESLint, eslint-config-next                             |

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm**, **yarn**, or **pnpm**

### Installation

```bash
# Clone the repository
git clone https://github.com/<your-username>/portfolio-2026.git
cd portfolio-2026

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be running at [http://localhost:3000](http://localhost:3000).

### Available Scripts

| Command         | Description                        |
| --------------- | ---------------------------------- |
| `npm run dev`   | Start development server           |
| `npm run build` | Create optimized production build  |
| `npm run start` | Serve production build             |
| `npm run lint`  | Run ESLint                         |

## 🌐 Internationalization

The portfolio supports **English** and **French** via a custom context-based i18n system in `lib/lang.tsx`. Language can be toggled from the navbar. All UI strings are centralized in translation records for easy maintenance.

## 📄 License

This project is personal and not licensed for redistribution. All rights reserved.

---

> Built with ☕ and ambition — *Julien*
