import React from 'react'
import Reveal from './Reveal.jsx'

export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <Reveal className="max-w-2xl mb-14">
      {eyebrow && (
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-purple dark:text-brand-blue mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">{title}</h2>
      {description && (
        <p className="text-ink/60 dark:text-paper/60 leading-relaxed">{description}</p>
      )}
    </Reveal>
  )
}
