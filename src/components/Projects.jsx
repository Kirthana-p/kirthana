import React from 'react'
import { ExternalLink, LayoutTemplate } from 'lucide-react'
import { GithubIcon } from './BrandIcons.jsx'
import { projects } from '../data/resumeData.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Projects() {
  return (
    <section id="projects" className="section-pad">
      <div className="container-max">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built"
          description="Applications where I worked across the stack — from interface to API to database."
        />

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((p, idx) => (
            <Reveal key={p.title} delay={idx * 0.1}>
              <div className="group glass rounded-3xl overflow-hidden shadow-glass dark:shadow-glass-dark hover:-translate-y-1.5 hover:shadow-glow transition-all duration-300 h-full flex flex-col">
                <div className="h-44 bg-brand-gradient-soft flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-brand-gradient opacity-10 group-hover:opacity-20 transition-opacity" />
                  <LayoutTemplate size={44} className="text-brand-purple dark:text-brand-blue opacity-70" />
                </div>
                <div className="p-7 flex flex-col flex-1">
                  <h3 className="font-semibold text-lg mb-1">{p.title}</h3>
                  <p className="text-xs font-mono text-brand-purple dark:text-brand-blue mb-3">{p.subtitle}</p>
                  <p className="text-sm text-ink/60 dark:text-paper/60 leading-relaxed mb-5 flex-1">
                    {p.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs font-mono px-2.5 py-1 rounded-full bg-ink/5 dark:bg-white/10 text-ink/70 dark:text-paper/70"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    {p.github ? (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-full glass hover:scale-105 transition-transform"
                      >
                        <GithubIcon size={15} /> Code
                      </a>
                    ) : (
                      <span
                        className="inline-flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-full bg-ink/5 dark:bg-white/5 text-ink/35 dark:text-paper/35 cursor-not-allowed"
                        title="Repository link not provided"
                      >
                        <GithubIcon size={15} /> Code
                      </span>
                    )}
                    {p.demo ? (
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-full bg-brand-gradient text-white hover:scale-105 transition-transform"
                      >
                        <ExternalLink size={15} /> Live Demo
                      </a>
                    ) : (
                      <span
                        className="inline-flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-full bg-ink/5 dark:bg-white/5 text-ink/35 dark:text-paper/35 cursor-not-allowed"
                        title="Live demo link not provided"
                      >
                        <ExternalLink size={15} /> Live Demo
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
