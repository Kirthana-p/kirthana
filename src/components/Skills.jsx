import React from 'react'
import { Code2, Globe, TestTube2, Wrench } from 'lucide-react'
import { skills } from '../data/resumeData.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const ICONS = {
  Programming: Code2,
  'Web Technologies': Globe,
  Testing: TestTube2,
  Tools: Wrench,
}

export default function Skills() {
  const categories = Object.entries(skills)

  return (
    <section id="skills" className="section-pad bg-paper-soft/60 dark:bg-white/[0.02]">
      <div className="container-max">
        <SectionHeading
          eyebrow="Skills"
          title="What I work with"
          description="A categorized breakdown of the languages, tools, and testing practices I use to validate software quality."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map(([category, items], idx) => {
            const Icon = ICONS[category] || Code2
            return (
              <Reveal key={category} delay={idx * 0.08}>
                <div className="glass rounded-3xl p-6 h-full shadow-glass dark:shadow-glass-dark hover:-translate-y-1.5 hover:shadow-glow transition-all duration-300">
                  <div className="w-10 h-10 rounded-xl bg-brand-gradient-soft flex items-center justify-center mb-4">
                    <Icon size={18} className="text-brand-purple dark:text-brand-blue" />
                  </div>
                  <h3 className="font-semibold mb-4">{category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((s) => (
                      <span
                        key={s}
                        className="text-xs font-mono px-3 py-1.5 rounded-full bg-ink/5 dark:bg-white/10 text-ink/70 dark:text-paper/70"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
