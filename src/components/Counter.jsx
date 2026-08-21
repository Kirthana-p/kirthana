import React, { useEffect, useState } from 'react'
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'

export default function Counter({ value, suffix = '' }) {
  const ref = React.useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const numeric = parseFloat(value)
  const isNumeric = !isNaN(numeric)

  const motionVal = useMotionValue(0)
  const spring = useSpring(motionVal, { duration: 1.2, bounce: 0 })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (inView && isNumeric) motionVal.set(numeric)
  }, [inView, isNumeric, numeric, motionVal])

  useEffect(() => {
    return spring.on('change', (v) => setDisplay(v))
  }, [spring])

  return (
    <span ref={ref} className="text-3xl md:text-4xl font-bold text-gradient">
      {isNumeric ? Math.round(display) : value}
      {suffix}
    </span>
  )
}
