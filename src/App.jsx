import React, { Suspense, lazy } from 'react'
import { ThemeProvider } from './context/ThemeContext.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import BackToTop from './components/BackToTop.jsx'

// Below-the-fold sections are lazy-loaded to keep the initial bundle small.
const About = lazy(() => import('./components/About.jsx'))
const Skills = lazy(() => import('./components/Skills.jsx'))
const Experience = lazy(() => import('./components/Experience.jsx'))
const Projects = lazy(() => import('./components/Projects.jsx'))
const Education = lazy(() => import('./components/Education.jsx'))
const Certifications = lazy(() => import('./components/Certifications.jsx'))
const Achievements = lazy(() => import('./components/Achievements.jsx'))
const Contact = lazy(() => import('./components/Contact.jsx'))
const Footer = lazy(() => import('./components/Footer.jsx'))

function SectionFallback() {
  return <div className="section-pad" aria-hidden="true" />
}

export default function App() {
  return (
    <ThemeProvider>
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-brand-gradient focus:text-white"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={<SectionFallback />}>
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Certifications />
          <Achievements />
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
      <BackToTop />
    </ThemeProvider>
  )
}
