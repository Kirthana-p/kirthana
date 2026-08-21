import React from 'react'
import { Target, Sparkles } from 'lucide-react'
import { profile, achievements } from '../data/resumeData.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import Counter from './Counter.jsx'

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container-max">
        <SectionHeading
          eyebrow="About"
          title="A tester's mindset, applied end to end"
          description="Here's a closer look at how I approach quality — from the objective driving my work to the summary of what I bring to a team."
        />

        <div className="grid md:grid-cols-2 gap-8">
          <Reveal className="glass rounded-3xl p-8 shadow-glass dark:shadow-glass-dark">
            <div className="w-11 h-11 rounded-xl bg-brand-gradient flex items-center justify-center mb-5">
              <Sparkles size={20} className="text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Professional Summary</h3>
            <p className="text-ink/65 dark:text-paper/65 leading-relaxed">{profile.summary}</p>
          </Reveal>

          <Reveal delay={0.1} className="glass rounded-3xl p-8 shadow-glass dark:shadow-glass-dark">
            <div className="w-11 h-11 rounded-xl bg-brand-gradient flex items-center justify-center mb-5">
              <Target size={20} className="text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Career Objective</h3>
            <p className="text-ink/65 dark:text-paper/65 leading-relaxed">{profile.objective}</p>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {achievements.map((a) => (
            <div
              key={a.label}
              className="glass rounded-2xl p-6 text-center shadow-glass dark:shadow-glass-dark"
            >
              <Counter value={a.value} />
              <p className="text-xs uppercase tracking-wide text-ink/50 dark:text-paper/50 mt-2">
                {a.label}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
