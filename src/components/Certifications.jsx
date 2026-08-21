import React from 'react'
import { Award } from 'lucide-react'
import { certifications } from '../data/resumeData.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Certifications() {
  return (
    <section id="certifications" className="section-pad bg-paper-soft/60 dark:bg-white/[0.02]">
      <div className="container-max">
        <SectionHeading eyebrow="Certifications" title="Credentials & training" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((c, idx) => (
            <Reveal key={c.name} delay={idx * 0.08}>
              <div className="glass rounded-2xl p-6 h-full shadow-glass dark:shadow-glass-dark hover:-translate-y-1.5 hover:shadow-glow transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-brand-gradient-soft flex items-center justify-center mb-4">
                  <Award size={18} className="text-brand-purple dark:text-brand-blue" />
                </div>
                <h3 className="font-semibold text-sm mb-1.5 leading-snug">{c.name}</h3>
                {c.issuer && (
                  <p className="text-xs text-ink/50 dark:text-paper/50 mb-2">{c.issuer}</p>
                )}
                <span className="font-mono text-xs text-brand-purple dark:text-brand-blue">
                  {c.year}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
