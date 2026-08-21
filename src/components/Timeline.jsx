import React from 'react'
import Reveal from './Reveal.jsx'

export default function Timeline({ items, renderItem }) {
  return (
    <div className="relative pl-8 md:pl-10">
      <div className="absolute left-[7px] md:left-[9px] top-2 bottom-2 w-px bg-gradient-to-b from-brand-blue via-brand-purple to-transparent" />
      <div className="space-y-10">
        {items.map((item, idx) => (
          <Reveal key={idx} delay={idx * 0.1} className="relative">
            <span className="absolute -left-8 md:-left-10 top-1.5 w-4 h-4 rounded-full bg-brand-gradient ring-4 ring-paper dark:ring-ink" />
            {renderItem(item)}
          </Reveal>
        ))}
      </div>
    </div>
  )
}
