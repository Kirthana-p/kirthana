import React from 'react'
import { Trophy } from 'lucide-react'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Achievements() {
  return (
    <section id="achievements" className="section-pad">
      <div className="container-max">
        <SectionHeading eyebrow="Achievements" title="Notable highlights" />

        <Reveal>
          <div className="glass rounded-3xl p-8 md:p-10 shadow-glass dark:shadow-glass-dark flex flex-col md:flex-row items-center gap-6">
            <div className="w-14 h-14 rounded-2xl bg-brand-gradient flex items-center justify-center shrink-0">
              <Trophy size={26} className="text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-1">HackerRank Java — Score 933</h3>
              <p className="text-sm text-ink/60 dark:text-paper/60 leading-relaxed">
                Achieved a strong problem-solving score on HackerRank's Java track (2024),
                reflecting solid fundamentals in core Java and logic building — skills that
                carry directly into writing reliable Selenium automation scripts.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
