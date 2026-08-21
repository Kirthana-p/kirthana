import React from 'react'
import { Mail, ArrowUpRight } from 'lucide-react'
import { LinkedinIcon } from './BrandIcons.jsx'
import { profile } from '../data/resumeData.js'

export default function Footer() {
  return (
    <footer className="px-6 md:px-12 py-10 border-t border-ink/10 dark:border-white/10">
      <div className="container-max flex flex-col md:flex-row items-center justify-between gap-6">
        <a href="#top" className="font-display font-bold text-lg">
          Kirthana<span className="text-gradient">.</span>
        </a>

        <div className="flex items-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="w-10 h-10 rounded-full glass flex items-center justify-center hover:scale-105 transition-transform"
          >
            <Mail size={16} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-10 h-10 rounded-full glass flex items-center justify-center hover:scale-105 transition-transform"
          >
            <LinkedinIcon size={16} />
          </a>
        </div>

        <a
          href="#contact"
          className="inline-flex items-center gap-1 text-sm font-medium text-ink/60 dark:text-paper/60 hover:text-brand-purple dark:hover:text-brand-blue transition-colors"
        >
          Get in touch <ArrowUpRight size={14} />
        </a>
      </div>
      <p className="text-center text-xs text-ink/35 dark:text-paper/35 mt-8">
        © {new Date().getFullYear()} {profile.name}. Built with React, Tailwind CSS & Framer Motion.
      </p>
    </footer>
  )
}
