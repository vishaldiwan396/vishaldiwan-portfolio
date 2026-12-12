import { Component, lazy, Suspense, useEffect, useState } from 'react'
import './effects.css'

/* Three shader accents: paper grain under the page, a slow gradient behind
   the masthead, a chrome VD in the running header.

   Rules they all follow:
   - Nothing loads until the page has loaded and the browser is idle.
   - No WebGL2, or any error from a shader: the page stays exactly as it
     was without them.
   - Reduced motion, or a phone / no-hover device: still frames only.
   The masthead gradient is always a still frame: its drift was too slow to
   see and cost a running GPU loop. */

const load = () => import('./shaders.jsx')
const PaperLayer = lazy(() => load().then((m) => ({ default: m.PaperLayer })))
const HeroGradient = lazy(() => load().then((m) => ({ default: m.HeroGradient })))
const MetalMark = lazy(() => load().then((m) => ({ default: m.MetalMark })))
const LineFigure = lazy(() => import('./figures.jsx'))

let webgl2
function hasWebGL2() {
  if (webgl2 === undefined) {
    try {
      const gl = document.createElement('canvas').getContext('webgl2')
      webgl2 = Boolean(gl)
      gl?.getExtension('WEBGL_lose_context')?.loseContext()
    } catch {
      webgl2 = false
    }
  }
  return webgl2
}

const REDUCE = '(prefers-reduced-motion: reduce)'
const PHONE = '(max-width: 640px), (hover: none)'

// null until the effects may start; then { still } for whether to animate.
function useFx() {
  const [fx, setFx] = useState(null)

  useEffect(() => {
    if (!hasWebGL2()) return undefined
    const reduce = window.matchMedia(REDUCE)
    const phone = window.matchMedia(PHONE)
    const update = () => setFx({ still: reduce.matches || phone.matches })

    let idleId
    let timerId
    const start = () => {
      if (window.requestIdleCallback) idleId = window.requestIdleCallback(update, { timeout: 1500 })
      else timerId = window.setTimeout(update, 300)
    }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })

    reduce.addEventListener('change', update)
    phone.addEventListener('change', update)
    return () => {
      window.removeEventListener('load', start)
      if (idleId && window.cancelIdleCallback) window.cancelIdleCallback(idleId)
      if (timerId) window.clearTimeout(timerId)
      reduce.removeEventListener('change', update)
      phone.removeEventListener('change', update)
    }
  }, [])

  return fx
}

// Any failure inside a shader leaves the page as it was.
class Quiet extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch() {}

  render() {
    return this.state.failed ? null : this.props.children
  }
}

function Shader({ children }) {
  return (
    <Quiet>
      <Suspense fallback={null}>{children}</Suspense>
    </Quiet>
  )
}

export function PaperGrain() {
  const fx = useFx()
  if (!fx) return null
  return (
    <div className="fx-paper" aria-hidden="true">
      <Shader>
        <PaperLayer />
      </Shader>
    </div>
  )
}

export function HeroGlow() {
  const fx = useFx()
  if (!fx) return null
  return (
    <div className="fx-hero" aria-hidden="true">
      <Shader>
        <HeroGradient />
      </Shader>
    </div>
  )
}

// The ink mark is always there; the chrome is laid over it once loaded.
export function Monogram() {
  const fx = useFx()
  const [hover, setHover] = useState(false)
  return (
    <span
      className="monogram"
      aria-hidden="true"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <img src="./art/vd-mark.svg" alt="" width="42" height="24" />
      {fx && (
        <span className="monogram-metal">
          <Shader>
            <MetalMark live={hover && !fx.still} />
          </Shader>
        </span>
      )}
    </span>
  )
}

/* A line figure beside each case study. The box keeps its 5:4 shape while
   the figure loads, so nothing on the page moves when it arrives. */
export function CaseFigure({ name, label }) {
  return (
    <div className="case-fig">
      <Quiet>
        <Suspense fallback={null}>
          <LineFigure name={name} label={label} />
        </Suspense>
      </Quiet>
    </div>
  )
}
