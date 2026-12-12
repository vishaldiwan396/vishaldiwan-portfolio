import { useEffect, useRef } from 'react'
import { basket, exploded, hub, loupe, plug, sieve } from '@lucasmarkes/hairline'

/* One line figure per case study. They rest until a pointer or keyboard
   reaches them, so the page holds still while it is being read. */
const FIGS = { basket, exploded, hub, loupe, plug, sieve }

export default function HairlineFigure({ name, label }) {
  const ref = useRef(null)
  useEffect(() => {
    const make = FIGS[name]
    if (!ref.current || !make) return undefined
    const fig = make(ref.current, { intensity: 0.45, theme: 'light', label })
    return () => fig.destroy()
  }, [name, label])
  return <div ref={ref} className="case-fig-draw" />
}
