import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Loader2 } from 'lucide-react'

const CASES = [
  'Login flow — valid credentials',
  'API response status === 200',
  'Regression suite — checkout',
  'Cross-browser rendering',
  'Form validation — edge cases',
]

export default function TestConsole() {
  const [passed, setPassed] = useState([])
  const [runningIdx, setRunningIdx] = useState(0)

  useEffect(() => {
    if (runningIdx >= CASES.length) {
      const reset = setTimeout(() => {
        setPassed([])
        setRunningIdx(0)
      }, 2200)
      return () => clearTimeout(reset)
    }
    const t = setTimeout(() => {
      setPassed((p) => [...p, CASES[runningIdx]])
      setRunningIdx((i) => i + 1)
    }, 850)
    return () => clearTimeout(t)
  }, [runningIdx])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.6, duration: 0.7 }}
      className="glass rounded-2xl p-5 shadow-glass dark:shadow-glass-dark w-full max-w-xs font-mono text-xs"
    >
      <div className="flex items-center gap-1.5 mb-3">
        <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
        <span className="ml-2 text-ink/40 dark:text-paper/40">test-suite.run</span>
      </div>
      <ul className="space-y-2 min-h-[130px]">
        {passed.map((c) => (
          <li key={c} className="flex items-start gap-2 text-brand-mint">
            <CheckCircle2 size={14} className="mt-0.5 shrink-0" />
            <span className="text-ink/70 dark:text-paper/70">{c}</span>
          </li>
        ))}
        {runningIdx < CASES.length && (
          <li className="flex items-start gap-2 text-brand-blue">
            <Loader2 size={14} className="mt-0.5 shrink-0 animate-spin" />
            <span className="text-ink/50 dark:text-paper/50">{CASES[runningIdx]}</span>
          </li>
        )}
      </ul>
      <div className="mt-3 pt-3 border-t border-ink/10 dark:border-paper/10 flex justify-between text-ink/40 dark:text-paper/40">
        <span>{passed.length}/{CASES.length} passed</span>
        <span className="text-brand-mint">exit 0</span>
      </div>
    </motion.div>
  )
}
