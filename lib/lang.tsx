'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

type Locale = 'en' | 'fr'

interface LangContextType {
  locale: Locale
  toggle: () => void
  t: (key: string) => string
}

const translations: Record<Locale, Record<string, string>> = {
  en: {
    // Navbar
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.skills': 'Skills',
    'nav.experience': 'Experience',
    'nav.contact': 'Contact',
    'nav.cta': "Let's Talk",

    // Hero
    'hero.status': 'Available for opportunities',
    'hero.title.0': 'Software Engineer',
    'hero.title.1': 'Full-Stack Developer',
    'hero.title.2': 'Cybersecurity Enthusiast',
    'hero.title.3': 'Systems Builder',
    'hero.tagline':
      'Building robust systems, crafting modern interfaces, and exploring the depths of cybersecurity. Engineering the future, one commit at a time.',
    'hero.cta.projects': 'View Projects',
    'hero.cta.contact': 'Contact Me',
    'hero.scroll': 'Scroll',

    // About
    'about.label': 'About',
    'about.title': 'Who am I ?',
    'about.description':
      'A technical builder driven by curiosity, precision, and the desire to ship meaningful software.',
    'about.p1.pre': "I'm a ",
    'about.p1.role': 'software engineer',
    'about.p1.mid':
      ' with a deep passion for building robust, scalable systems. From modern web applications to low-level systems programming, I thrive at the intersection of ',
    'about.p1.excellence': 'engineering excellence',
    'about.p1.and': ' and ',
    'about.p1.creative': 'creative problem-solving',
    'about.p2.pre': 'Currently studying at ',
    'about.p2.school': 'EPITECH',
    'about.p2.post':
      ', I spend my time developing full-stack applications, exploring cybersecurity through CTF challenges, building SaaS products, and pushing the boundaries of what\'s possible with modern technology.',
    'about.p3':
      "I believe in writing clean, maintainable code that solves real problems. Whether it's architecting a cloud platform, hardening a system's security, or crafting pixel-perfect interfaces, I approach every project with the same dedication to quality and performance.",
    'about.highlight.fullstack': 'Full-Stack',
    'about.highlight.fullstack.desc':
      'Building end-to-end solutions with modern frameworks',
    'about.highlight.security': 'Security-First',
    'about.highlight.security.desc':
      'OWASP-driven development and threat-aware architecture',
    'about.highlight.systems': 'Systems',
    'about.highlight.systems.desc':
      'Low-level programming and performance optimization',
    'about.highlight.product': 'Product',
    'about.highlight.product.desc':
      'Startup mindset with focus on shipping real products',
    'about.stat.projects': 'Projects',
    'about.stat.technologies': 'Technologies',
    'about.stat.years': 'Years Coding',

    // Projects
    'projects.label': 'Projects',
    'projects.title': 'Featured Work',
    'projects.description':
      'A selection of projects that showcase my technical range and product thinking.',
    'projects.phishnet.desc':
      'Advanced phishing detection and prevention platform. Uses machine learning to analyze suspicious emails and URLs in real-time, protecting organizations from social engineering attacks.',
    'projects.middlecloud.desc':
      'BYOK encryption middleware enabling companies to secure their data before storing it in US clouds and limit the risks associated with the Cloud Act. (EPITECH Innovative Project)',
    'projects.epistock.desc':
      'Inventory management platform developed for the EPITECH Saint-André (La Réunion) campus to track and organize equipment usage.',
    'projects.cliiink.desc':
      'Digital platform encouraging Réunion residents to recycle in exchange for local rewards, in order to promote environmentally friendly behavior and support the local economy.',
    'projects.code': 'Code',
    'projects.demo': 'Demo',

    // Skills
    'skills.label': 'Skills',
    'skills.title': 'Tech Arsenal',
    'skills.description':
      'Technologies and tools I use to build, secure, and deploy modern software.',
    'skills.frontend': 'Frontend',
    'skills.backend': 'Backend',
    'skills.systems': 'Systems',
    'skills.cybersecurity': 'Cybersecurity',
    'skills.devops': 'DevOps & Tools',

    // Experience
    'experience.label': 'Journey',
    'experience.title': 'Experience & Evolution',
    'experience.description':
      'My path through technology - from systems programming to full-stack engineering and cybersecurity.',
    'experience.2022.title': 'EPITECH - Computer Science',
    'experience.2022.desc':
      'Started intensive software engineering program. Deep dive into C, C++, Unix systems, and algorithmic thinking. Built the foundation for everything that followed.',
    'experience.2023.title': 'Full-Stack Development',
    'experience.2023.desc':
      'Expanded into web development. Built multiple full-stack applications using React, Node.js, and modern frameworks. Discovered the power of shipping products.',
    'experience.2024.title': 'Cybersecurity & CTF',
    'experience.2024.desc':
      'Dove into cybersecurity. Participated in CTF competitions, studied OWASP Top 10, penetration testing methodologies, and network security fundamentals.',
    'experience.2025.title': 'SaaS & Startup Projects',
    'experience.2025.desc':
      'Started building SaaS products and exploring entrepreneurship. Focus on scalable architectures, product-market fit, and delivering value through technology.',
    'experience.2026.title': 'Engineering the Future',
    'experience.2026.desc':
      'Combining all skills into building impactful software. Exploring systems programming with Rust, advanced cloud infrastructure, and AI-powered solutions.',

    // Cyber
    'cyber.label': 'Cyber',
    'cyber.title': 'Security Mindset',
    'cyber.description':
      "Cybersecurity isn't just a skill, it's a way of thinking about every system I build.",
    'cyber.stat.projects': 'Projects Shipped',
    'cyber.stat.tech': 'Technologies',
    'cyber.stat.security': 'Security Mindset',
    'cyber.stat.systems': 'Systems',
    'cyber.ctf.title': 'CTF & Security Research',
    'cyber.ctf.desc':
      'Active in Capture The Flag competitions. Focused on web exploitation, binary analysis, and cryptographic challenges.',

    // Contact
    'contact.label': 'Contact',
    'contact.title': "Let's Connect",
    'contact.description':
      "Interested in working together? Let's build something great.",
    'contact.heading': 'Get in touch',
    'contact.text':
      "Whether you have a project idea, a job opportunity, or just want to chat about technology, I'm always open to connecting with fellow builders and innovators.",
    'contact.form.name': 'Name',
    'contact.form.name.placeholder': 'Your name',
    'contact.form.email': 'Email',
    'contact.form.email.placeholder': 'your@email.com',
    'contact.form.message': 'Message',
    'contact.form.message.placeholder':
      'Tell me about your project or idea...',
    'contact.form.send': 'Send Message',

    // Footer
    'footer.rights': 'All rights reserved.',
    'footer.built': 'Designed & built with Next.js, Three.js, and a lot of ☕',
  },
  fr: {
    // Navbar
    'nav.about': 'À propos',
    'nav.projects': 'Projets',
    'nav.skills': 'Compétences',
    'nav.experience': 'Parcours',
    'nav.contact': 'Contact',
    'nav.cta': 'Discutons',

    // Hero
    'hero.status': 'Disponible pour de nouvelles opportunités',
    'hero.title.0': 'Ingénieur Logiciel',
    'hero.title.1': 'Développeur Full-Stack',
    'hero.title.2': 'Passionné de Cybersécurité',
    'hero.title.3': 'Architecte Systèmes',
    'hero.tagline':
      'Conception de systèmes robustes, création d\'interfaces modernes et exploration des profondeurs de la cybersécurité. Construire le futur, un commit à la fois.',
    'hero.cta.projects': 'Voir les projets',
    'hero.cta.contact': 'Me contacter',
    'hero.scroll': 'Défiler',

    // About
    'about.label': 'À propos',
    'about.title': 'Qui suis-je ?',
    'about.description':
      'Un développeur technique animé par la curiosité, la précision et l\'envie de livrer des logiciels qui comptent.',
    'about.p1.pre': 'Je suis ',
    'about.p1.role': 'ingénieur logiciel',
    'about.p1.mid':
      ' avec une passion profonde pour la construction de systèmes robustes et scalables. Des applications web modernes à la programmation système bas niveau, je m\'épanouis à l\'intersection de ',
    'about.p1.excellence': 'l\'excellence technique',
    'about.p1.and': ' et de la ',
    'about.p1.creative': 'résolution créative de problèmes',
    'about.p2.pre': 'Actuellement étudiant à ',
    'about.p2.school': 'EPITECH',
    'about.p2.post':
      ', je passe mon temps à développer des applications full-stack, explorer la cybersécurité via des défis CTF, construire des produits SaaS et repousser les limites du possible avec les technologies modernes.',
    'about.p3':
      'Je crois en l\'écriture de code propre et maintenable qui résout de vrais problèmes. Qu\'il s\'agisse d\'architecturer une plateforme cloud, de renforcer la sécurité d\'un système ou de créer des interfaces pixel-perfect, j\'aborde chaque projet avec la même exigence de qualité et de performance.',
    'about.highlight.fullstack': 'Full-Stack',
    'about.highlight.fullstack.desc':
      'Solutions complètes avec des frameworks modernes',
    'about.highlight.security': 'Sécurité d\'abord',
    'about.highlight.security.desc':
      'Développement guidé par OWASP et architecture consciente des menaces',
    'about.highlight.systems': 'Systèmes',
    'about.highlight.systems.desc':
      'Programmation bas niveau et optimisation des performances',
    'about.highlight.product': 'Produit',
    'about.highlight.product.desc':
      'Esprit startup avec un focus sur la livraison de vrais produits',
    'about.stat.projects': 'Projets',
    'about.stat.technologies': 'Technologies',
    'about.stat.years': 'Ans de code',

    // Projects
    'projects.label': 'Projets',
    'projects.title': 'Projets en vedette',
    'projects.description':
      'Une sélection de projets qui illustrent ma polyvalence technique et ma vision produit.',
    'projects.phishnet.desc':
      'Plateforme avancée de détection et de prévention du phishing. Utilise le machine learning pour analyser les emails et URLs suspects en temps réel, protégeant les organisations contre les attaques d\'ingénierie sociale.',
    'projects.middlecloud.desc':
      'Middleware de chiffrement BYOK permettant aux entreprises de sécuriser leurs données avant stockage sur des cloud américains et de limiter les risques liés au Cloud Act. (EPITECH Innovative Project)',
    'projects.epistock.desc':
      'Plateforme de gestion d’inventaire développée pour le campus EPITECH Saint-André (La Réunion) afin de suivre et organiser l’utilisation du matériel.',
    'projects.cliiink.desc':
      'Plateforme digitale incitant les Réunionnais à recycler en échange de récompenses locales, afin de favoriser des comportements écologiques et soutenir l’économie locale.',
    'projects.code': 'Code',
    'projects.demo': 'Démo',

    // Skills
    'skills.label': 'Compétences',
    'skills.title': 'Arsenal Tech',
    'skills.description':
      'Technologies et outils que j\'utilise pour construire, sécuriser et déployer des logiciels modernes.',
    'skills.frontend': 'Frontend',
    'skills.backend': 'Backend',
    'skills.systems': 'Systèmes',
    'skills.cybersecurity': 'Cybersécurité',
    'skills.devops': 'DevOps & Outils',

    // Experience
    'experience.label': 'Parcours',
    'experience.title': 'Expérience & Évolution',
    'experience.description':
      'Mon parcours à travers la technologie, de la programmation système au développement full-stack et à la cybersécurité.',
    'experience.2022.title': 'EPITECH - Informatique',
    'experience.2022.desc':
      'Début du programme intensif d\'ingénierie logicielle. Immersion dans le C, C++, les systèmes Unix et la pensée algorithmique. Construction des fondations de tout ce qui a suivi.',
    'experience.2023.title': 'Développement Full-Stack',
    'experience.2023.desc':
      'Expansion vers le développement web. Construction de multiples applications full-stack avec React, Node.js et des frameworks modernes. Découverte du pouvoir de livrer des produits.',
    'experience.2024.title': 'Cybersécurité & CTF',
    'experience.2024.desc':
      'Plongée dans la cybersécurité. Participation à des CTF, étude du Top 10 OWASP, méthodologies de pentesting et fondamentaux de la sécurité réseau.',
    'experience.2025.title': 'SaaS & Projets Startup',
    'experience.2025.desc':
      'Début de la construction de produits SaaS et exploration de l\'entrepreneuriat. Focus sur les architectures scalables, le product-market fit et la création de valeur par la technologie.',
    'experience.2026.title': 'Construire le futur',
    'experience.2026.desc':
      'Combinaison de toutes les compétences pour construire des logiciels à impact. Exploration de la programmation système avec Rust, l\'infrastructure cloud avancée et les solutions basées sur l\'IA.',

    // Cyber
    'cyber.label': 'Cyber',
    'cyber.title': 'Esprit Sécurité',
    'cyber.description':
      'La cybersécurité n\'est pas qu\'une compétence, c\'est une façon de penser chaque système que je construis.',
    'cyber.stat.projects': 'Projets livrés',
    'cyber.stat.tech': 'Technologies',
    'cyber.stat.security': 'Esprit Sécurité',
    'cyber.stat.systems': 'Systèmes',
    'cyber.ctf.title': 'CTF & Recherche en sécurité',
    'cyber.ctf.desc':
      'Actif dans les Capture The Flag. Spécialisé en exploitation web, analyse binaire et défis cryptographiques.',

    // Contact
    'contact.label': 'Contact',
    'contact.title': 'Connectons-nous',
    'contact.description':
      'Intéressé par une collaboration ? Construisons quelque chose de génial.',
    'contact.heading': 'Me contacter',
    'contact.text':
      'Que vous ayez une idée de projet, une opportunité professionnelle ou simplement envie de discuter technologie, je suis toujours ouvert aux échanges avec des créateurs et innovateurs.',
    'contact.form.name': 'Nom',
    'contact.form.name.placeholder': 'Votre nom',
    'contact.form.email': 'Email',
    'contact.form.email.placeholder': 'votre@email.com',
    'contact.form.message': 'Message',
    'contact.form.message.placeholder':
      'Parlez-moi de votre projet ou idée...',
    'contact.form.send': 'Envoyer',

    // Footer
    'footer.rights': 'Tous droits réservés.',
    'footer.built': 'Conçu & développé avec Next.js, Three.js et beaucoup de ☕',
  },
}

const LangContext = createContext<LangContextType | undefined>(undefined)

export function LangProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('fr')

  const toggle = () => {
    setLocale((prev) => (prev === 'en' ? 'fr' : 'en'))
  }

  const t = (key: string): string => {
    return translations[locale][key] ?? key
  }

  return (
    <LangContext.Provider value={{ locale, toggle, t }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  const context = useContext(LangContext)
  if (!context) {
    throw new Error('useLang must be used within a LangProvider')
  }
  return context
}
