import React from 'react'
import { GraduationCap } from 'lucide-react'
import { education } from '../data/resumeData.js'
import SectionHeading from './SectionHeading.jsx'
import Timeline from './Timeline.jsx'

export default function Education() {
  return (
    <section id="education" className="section-pad bg-paper-soft/60 dark:bg-white/[0.02]">
      <div className="container-max">
        <SectionHeading eyebrow="Education" title="Academic background" />

        <Timeline
          items={education}
          renderItem={(item) => (
            <div className="glass rounded-2xl p-6 shadow-glass dark:shadow-glass-dark">
              <div className="flex items-start gap-3 mb-2">
                <GraduationCap size={18} className="text-brand-purple dark:text-brand-blue mt-1 shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg">{item.degree}</h3>
                  <p className="text-sm text-ink/50 dark:text-paper/50">{item.school}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                <span className="font-mono text-xs px-3 py-1 rounded-full bg-brand-gradient-soft text-brand-purple dark:text-brand-blue">
                  {item.duration}
                </span>
                <span className="font-mono text-xs px-3 py-1 rounded-full bg-ink/5 dark:bg-white/10 text-ink/70 dark:text-paper/70">
                  {item.cgpa}
                </span>
              </div>
            </div>
          )}
        />
      </div>
    </section>
  )
}
