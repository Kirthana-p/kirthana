import React from 'react'
import { experience } from '../data/resumeData.js'
import SectionHeading from './SectionHeading.jsx'
import Timeline from './Timeline.jsx'

export default function Experience() {
  return (
    <section id="experience" className="section-pad">
      <div className="container-max">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've worked"
          description="Hands-on roles that shaped my approach to testing and quality assurance."
        />

        <Timeline
          items={experience}
          renderItem={(item) => (
            <div className="glass rounded-2xl p-6 shadow-glass dark:shadow-glass-dark">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h3 className="font-semibold text-lg">{item.role}</h3>
                <span className="font-mono text-xs px-3 py-1 rounded-full bg-brand-gradient-soft text-brand-purple dark:text-brand-blue">
                  {item.duration}
                </span>
              </div>
              <p className="text-sm text-ink/50 dark:text-paper/50 mb-3">{item.company}</p>
              <ul className="space-y-1.5">
                {item.points.map((p, i) => (
                  <li key={i} className="text-sm text-ink/65 dark:text-paper/65 flex gap-2">
                    <span className="text-brand-purple dark:text-brand-blue mt-1">•</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        />
      </div>
    </section>
  )
}
