import React from 'react'
import { motion } from 'framer-motion'
import { Download, Mail, MapPin } from 'lucide-react'
import { profile } from '../data/resumeData.js'
import TypingText from './TypingText.jsx'
import TestConsole from './TestConsole.jsx'

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center pt-28 pb-16 px-6 md:px-12 overflow-hidden"
    >
      {/* Animated gradient blobs */}
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute top-[-10%] left-[-5%] w-[420px] h-[420px] rounded-full bg-brand-blue/30 blur-3xl animate-blob" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[420px] h-[420px] rounded-full bg-brand-purple/30 blur-3xl animate-blob [animation-delay:4s]" />
        <div className="absolute top-1/3 right-1/4 w-[280px] h-[280px] rounded-full bg-brand-mint/20 blur-3xl animate-blob [animation-delay:8s]" />
      </div>

      <div className="container-max grid md:grid-cols-[1.15fr,0.85fr] gap-16 items-center w-full">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-sm text-brand-purple dark:text-brand-blue mb-4 flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-brand-mint animate-pulse" />
            Available for QA opportunities
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.05] mb-6"
          >
            Hi, I'm {profile.name.split(' ')[0]}.
            <br />
            I build confidence in
            <br />
            <TypingText words={profile.titles} />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-ink/60 dark:text-paper/60 max-w-xl leading-relaxed mb-4"
          >
            {profile.summary}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex items-center gap-1.5 text-sm text-ink/50 dark:text-paper/50 mb-8"
          >
            <MapPin size={14} /> {profile.location}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="/Kirthana-P-Resume.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-gradient text-white font-medium shadow-glow hover:scale-105 active:scale-95 transition-transform"
            >
              <Download size={17} /> Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass font-medium hover:scale-105 active:scale-95 transition-transform"
            >
              <Mail size={17} /> Contact Me
            </a>
          </motion.div>
        </div>

        <div className="flex flex-col items-center gap-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute inset-0 rounded-full bg-brand-gradient blur-2xl opacity-40 animate-float-slow" />
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width="288"
              height="288"
              className="relative w-56 h-56 md:w-72 md:h-72 rounded-full object-cover ring-4 ring-white/70 dark:ring-white/10 shadow-glass dark:shadow-glass-dark"
              loading="eager"
            />
          </motion.div>
          <TestConsole />
        </div>
      </div>
    </section>
  )
}
