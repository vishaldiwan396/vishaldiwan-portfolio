import { useEffect, useRef, useState } from 'react'
import './App.css'
import { CaseFigure, HeroGlow, Monogram, PaperGrain } from './effects/Effects.jsx'

const CURVES = [
  'M0 30 C 200 6, 420 6, 640 22 S 1000 42, 1200 14',
  'M0 16 C 240 40, 460 40, 700 20 S 1020 2, 1200 26',
  'M0 24 C 180 4, 400 44, 660 26 S 980 6, 1200 20',
  'M0 20 C 260 38, 480 2, 720 24 S 1040 40, 1200 16',
]

function Curve({ index = 0 }) {
  return (
    <div className="curve-wrap" data-parallax>
      <svg
        className="curve reveal-el"
        viewBox="0 0 1200 44"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path d={CURVES[index % CURVES.length]} />
      </svg>
    </div>
  )
}

/* Before / after on the same scale — usually a time figure going down,
   but beforeRatio lets a bar represent a quantity going up instead
   (e.g. capacity) without the longer bar overflowing its track. */
function TimeBar({ label, beforeLabel, afterLabel, ratio, beforeRatio = 1 }) {
  return (
    <div className="timebar reveal-el">
      <p className="timebar-label">{label}</p>
      <div className="timebar-row">
        <span className="timebar-key">Before</span>
        <span className="timebar-track">
          <span
            className="timebar-fill is-before"
            style={{ '--w': `${Math.round(beforeRatio * 100)}%` }}
          />
        </span>
        <span className="timebar-val">{beforeLabel}</span>
      </div>
      <div className="timebar-row">
        <span className="timebar-key">After</span>
        <span className="timebar-track">
          <span
            className="timebar-fill is-after"
            style={{ '--w': `${Math.round(ratio * 100)}%` }}
          />
        </span>
        <span className="timebar-val">{afterLabel}</span>
      </div>
    </div>
  )
}

function NavDiagram() {
  return (
    <figure className="diagram reveal-el" tabIndex={0}>
      <svg
        viewBox="0 0 620 250"
        role="img"
        aria-label="Reconciliation flow: records enter rule lookups. Matches clear outright and need no review, covering 90% of mismatches. Only rule failures escalate to an investigation agent, which flags a likely cause; every one of those goes to a human, and 70% are approved unchanged."
      >
        <defs>
          <marker
            id="nav-arrow"
            viewBox="0 0 8 8"
            refX="7"
            refY="4"
            markerWidth="7"
            markerHeight="7"
            orient="auto"
          >
            <polygon points="0,1 8,4 0,7" fill="currentColor" />
          </marker>
        </defs>

        <g className="dg-node" data-step="1">
          <rect x="6" y="20" width="140" height="54" />
          <text x="76" y="44">Four data feeds</text>
          <text x="76" y="61" className="dg-sub">records in</text>
        </g>

        <g className="dg-edge" data-step="2">
          <line x1="146" y1="47" x2="190" y2="47" markerEnd="url(#nav-arrow)" />
        </g>

        <g className="dg-node" data-step="3">
          <rect x="196" y="20" width="140" height="54" />
          <text x="266" y="44">Rule lookups</text>
          <text x="266" y="61" className="dg-sub">deterministic</text>
        </g>

        <g className="dg-edge" data-step="4">
          <line x1="266" y1="74" x2="266" y2="144" markerEnd="url(#nav-arrow)" />
          <text x="278" y="112" className="dg-edge-label is-side">match</text>
        </g>

        <g className="dg-node is-good" data-step="5">
          <rect x="196" y="150" width="140" height="54" />
          <text x="266" y="174">Cleared</text>
          <text x="266" y="191" className="dg-sub">90%, no review</text>
        </g>

        <g className="dg-edge" data-step="6">
          <line x1="336" y1="47" x2="414" y2="47" markerEnd="url(#nav-arrow)" />
          <text x="375" y="38" className="dg-edge-label">no match</text>
        </g>

        <g className="dg-node is-halt" data-step="7">
          <rect x="420" y="20" width="140" height="54" />
          <text x="490" y="44">Investigation agent</text>
          <text x="490" y="61" className="dg-sub">semantic + vector</text>
        </g>

        <g className="dg-edge" data-step="8">
          <line x1="490" y1="74" x2="490" y2="144" markerEnd="url(#nav-arrow)" />
          <text x="502" y="112" className="dg-edge-label is-side">flags cause</text>
        </g>

        <g className="dg-node" data-step="9">
          <rect x="420" y="150" width="140" height="54" />
          <text x="490" y="174">Human review</text>
          <text x="490" y="191" className="dg-sub">70% approved as-is</text>
        </g>

        <text x="6" y="232" className="dg-note">
          The agent flags a likely cause. It never auto-resolves.
        </text>
      </svg>
      <figcaption>
        The cheap deterministic path runs first. The model is an escalation, not
        a front door.
      </figcaption>
    </figure>
  )
}

function McpDiagram() {
  return (
    <figure className="diagram reveal-el" tabIndex={0}>
      <svg
        viewBox="0 0 620 596"
        role="img"
        aria-label="Two research agents read a legacy CRM through a custom MCP server. A collator merges their output into one source of truth, a checker verifies every citation and reviews their flags, and a human approves the content and facts before a presentation agent builds the deck. After QA, a director agent absorbs the feedback and evolves each run."
      >
        <defs>
          <marker
            id="mcp-arrow"
            viewBox="0 0 8 8"
            refX="7"
            refY="4"
            markerWidth="7"
            markerHeight="7"
            orient="auto"
          >
            <polygon points="0,1 8,4 0,7" fill="currentColor" />
          </marker>
        </defs>

        <g className="dg-node" data-step="1">
          <rect x="185" y="8" width="250" height="48" />
          <text x="310" y="30">Legacy CRM via MCP server</text>
          <text x="310" y="47" className="dg-sub">system of record</text>
        </g>

        <g className="dg-edge" data-step="2">
          <polyline points="310,56 310,74 145,74 145,86" markerEnd="url(#mcp-arrow)" />
          <polyline points="310,56 310,74 475,74 475,86" markerEnd="url(#mcp-arrow)" />
        </g>

        <g className="dg-node" data-step="3">
          <rect x="20" y="90" width="250" height="52" />
          <text x="145" y="114">Research agent</text>
          <text x="145" y="131" className="dg-sub">financial detail</text>
        </g>

        <g className="dg-node" data-step="3">
          <rect x="350" y="90" width="250" height="52" />
          <text x="475" y="114">Research agent</text>
          <text x="475" y="131" className="dg-sub">people · Apify</text>
        </g>

        <g className="dg-edge" data-step="4">
          <polyline points="145,142 145,163 310,163 310,178" markerEnd="url(#mcp-arrow)" />
          <polyline points="475,142 475,163 310,163" />
        </g>

        <g className="dg-node" data-step="5">
          <rect x="185" y="182" width="250" height="52" />
          <text x="310" y="206">Collator</text>
          <text x="310" y="223" className="dg-sub">one source of truth</text>
        </g>

        <g className="dg-edge" data-step="6">
          <line x1="310" y1="234" x2="310" y2="260" markerEnd="url(#mcp-arrow)" />
        </g>

        <g className="dg-node" data-step="7">
          <rect x="185" y="264" width="250" height="52" />
          <text x="310" y="288">Checker</text>
          <text x="310" y="305" className="dg-sub">citations · prior flags</text>
        </g>

        <g className="dg-edge" data-step="8">
          <line x1="310" y1="316" x2="310" y2="342" markerEnd="url(#mcp-arrow)" />
        </g>

        <g className="dg-node is-good" data-step="9">
          <rect x="185" y="346" width="250" height="52" />
          <text x="310" y="370">Human review</text>
          <text x="310" y="387" className="dg-sub">content and facts</text>
        </g>

        <g className="dg-edge" data-step="9">
          <line x1="310" y1="398" x2="310" y2="424" markerEnd="url(#mcp-arrow)" />
          <text x="322" y="416" className="dg-edge-label is-side">approves</text>
        </g>

        <g className="dg-node" data-step="9">
          <rect x="185" y="428" width="250" height="52" />
          <text x="310" y="452">Presentation agent</text>
          <text x="310" y="469" className="dg-sub">builds the deck</text>
        </g>

        <g className="dg-edge" data-step="9">
          <line x1="310" y1="480" x2="310" y2="506" markerEnd="url(#mcp-arrow)" />
          <text x="322" y="498" className="dg-edge-label is-side">after QA</text>
        </g>

        <g className="dg-node" data-step="9">
          <rect x="185" y="510" width="250" height="52" />
          <text x="310" y="534">Director agent</text>
          <text x="310" y="551" className="dg-sub">evolves on feedback</text>
        </g>

        <text x="6" y="584" className="dg-note">
          Every number is verified twice, independently. Unsourced numbers are flagged, not written.
        </text>
      </svg>
      <figcaption>
        Seven stages, one human gate. Nothing reaches a director’s desk that a
        person has not approved, and the last agent absorbs their feedback:
        after roughly thirty runs it carries most of it.
      </figcaption>
    </figure>
  )
}

/* ------------------------------------------------------------------
   Generative field.

   Seeded value-noise flow field. Most paths resolve along the field;
   a small minority diverge and are drawn in the escalation colour.
   Same argument the page makes, drawn rather than stated. Seeded, so
   the composition is identical on every load.
   ------------------------------------------------------------------ */
const FIELD_SEED = 20240701

function mulberry32(a) {
  return function rng() {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function makeNoise(rng) {
  const size = 64
  const lattice = new Float32Array(size * size)
  for (let i = 0; i < lattice.length; i += 1) lattice[i] = rng()
  const smooth = (t) => t * t * (3 - 2 * t)
  return function noise(x, y) {
    const xi = Math.floor(x)
    const yi = Math.floor(y)
    const xf = smooth(x - xi)
    const yf = smooth(y - yi)
    const at = (gx, gy) =>
      lattice[(((gy % size) + size) % size) * size + (((gx % size) + size) % size)]
    const a = at(xi, yi)
    const b = at(xi + 1, yi)
    const c = at(xi, yi + 1)
    const d = at(xi + 1, yi + 1)
    return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf
  }
}

function Field() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let paths = []
    let step = 0
    let steps = 96

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      if (!w || !h) return
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)

      const rng = mulberry32(FIELD_SEED)
      const noise = makeNoise(rng)
      const count = Math.max(60, Math.round(w / 5))
      const scale = 0.0042

      paths = []
      for (let i = 0; i < count; i += 1) {
        // A small minority diverge from the field. Those are the escalations.
        const diverges = rng() < 0.055
        paths.push({
          x: rng() * w,
          y: rng() * h,
          diverges,
          drift: (rng() - 0.5) * 0.9,
          pts: [],
        })
      }

      for (let s = 0; s < steps; s += 1) {
        paths.forEach((p) => {
          p.pts.push([p.x, p.y])
          const n = noise(p.x * scale * 12, p.y * scale * 12)
          const angle = n * Math.PI * 2 + (p.diverges ? p.drift * s * 0.02 : 0)
          p.x += Math.cos(angle) * 2.1
          p.y += Math.sin(angle) * 2.1 * 0.55
        })
      }
      step = reduce ? steps : 0
    }

    const paint = () => {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      ctx.clearRect(0, 0, w, h)
      paths.forEach((p) => {
        const upto = Math.min(step, p.pts.length)
        if (upto < 2) return
        ctx.beginPath()
        ctx.moveTo(p.pts[0][0], p.pts[0][1])
        for (let i = 1; i < upto; i += 1) ctx.lineTo(p.pts[i][0], p.pts[i][1])
        ctx.strokeStyle = p.diverges
          ? 'rgba(138, 98, 32, 0.5)'
          : 'rgba(35, 32, 27, 0.14)'
        ctx.lineWidth = p.diverges ? 1.1 : 0.8
        ctx.stroke()
      })
    }

    const tick = () => {
      if (step < steps) {
        step += 1
        paint()
        raf = window.requestAnimationFrame(tick)
      }
    }

    const start = () => {
      build()
      paint()
      if (!reduce && step < steps) raf = window.requestAnimationFrame(tick)
    }

    start()

    let resizeTimer
    const onResize = () => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(() => {
        window.cancelAnimationFrame(raf)
        start()
      }, 200)
    }
    window.addEventListener('resize', onResize)

    return () => {
      window.cancelAnimationFrame(raf)
      window.clearTimeout(resizeTimer)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <figure className="field">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="A generated flow field. Most paths resolve along the same underlying field; a small number diverge and are drawn in the escalation colour."
      />
      <figcaption>Most paths resolve. A few escalate.</figcaption>
    </figure>
  )
}

/* A small seeded seal. Each principle gets its own mark, generated
   rather than drawn, so the set feels of a piece without repeating. */
function polar(cx, cy, r, deg) {
  const a = ((deg - 90) * Math.PI) / 180
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)]
}

function arcPath(cx, cy, r, start, end) {
  const [x1, y1] = polar(cx, cy, r, start)
  const [x2, y2] = polar(cx, cy, r, end)
  const large = end - start > 180 ? 1 : 0
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`
}

function Glyph({ seed }) {
  const rng = mulberry32(seed * 2654435761)
  const rings = []
  const count = 3 + Math.floor(rng() * 3)
  for (let i = 0; i < count; i += 1) {
    const r = 7 + i * 5.5 + rng() * 2
    const start = rng() * 360
    const sweep = 70 + rng() * 190
    rings.push({ r, start, end: start + sweep, accent: i === count - 1 })
  }
  const dot = polar(24, 24, 4 + rng() * 3, rng() * 360)
  return (
    <svg className="glyph" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      {rings.map((g) => (
        <path
          key={`${g.r}-${g.start}`}
          d={arcPath(24, 24, g.r, g.start, g.end)}
          className={g.accent ? 'glyph-accent' : undefined}
        />
      ))}
      <circle cx={dot[0]} cy={dot[1]} r="1.4" className="glyph-dot" />
    </svg>
  )
}

const PRINCIPLES = [
  {
    line: 'How much autonomy a system gets.',
    note: 'Set per system, against what that system is allowed to get wrong. Reconciliation clears 90% of mismatches unattended. Investment profiles began with a person on every figure. Same year, opposite settings, both deliberate.',
  },
  {
    line: 'When that setting moves.',
    note: 'Autonomy gets extended when a system earns it. On the profile pipeline a manager checked each file before it reached a director. The final agent absorbed directors’ feedback across runs until the changes they asked for dropped sharply, and the manager check came out. The tier went away because it had stopped adding anything.',
  },
  {
    line: 'Who else gets to make these calls.',
    note: 'Fourteen Claude skills run in production and none of them depends on me to keep running. An eight-module training guide takes teams from prompting through connectors, research and building their own skills, against a live dossier of what is running. The people closest to a workflow should decide how much of it a model holds.',
  },
]

/* The artwork layer is one piece now: the rosette, behind the masthead.
   The other five pieces used to run down the margins, seventeen of them
   moving at once, and the reader could not tell which motion mattered.
   The case studies carry line figures instead, each in a fixed slot.
   The rosette stops under prefers-reduced-motion. */
const ROSETTE = './art/ink/01-rosette-masthead.svg'

function Motif({ src, x, top, size, mode = 'spin', dur = 220, tilt = 0, opacity = 0.18 }) {
  const style = {
    top,
    '--x': `${x}px`,
    '--size': `${size}px`,
    '--dur': `${dur}s`,
    '--tilt': `${tilt}deg`,
    '--o': opacity,
    backgroundImage: `url('${src}')`,
  }
  return <div className="motif" aria-hidden="true" data-mode={mode} style={style} />
}

/* Six labelled blocks per case study became three. Nothing was rewritten:
   the original blocks are grouped, and where an original lead-in carried
   meaning the sentence after it depends on, it survives as an inline cue. */
const GROUPS = [
  [1, 'The situation.'],
  [2, 'The call.'],
  [3, 'What happened.'],
]

/* Five figures added to carry arguments the prose was carrying alone. Same
   grammar as the existing diagrams: hairline strokes, mono labels, no fills
   except the two semantic accents, which never decorate. */

function AutonomyScale() {
  return (
    <figure className="diagram fig-scale reveal-el" tabIndex={0}>
      <svg
        viewBox="0 0 620 128"
        role="img"
        aria-label="A scale from a person on every output to running alone. Payroll sits at the far left with no autonomy, investment profiles left of centre with an arrow showing the setting moved right when a review tier came out, and NAV reconciliation at the right, ninety percent unattended."
      >
        <defs>
          <marker
            id="sc-arrow"
            viewBox="0 0 8 8"
            refX="7"
            refY="4"
            markerWidth="7"
            markerHeight="7"
            orient="auto"
          >
            <path d="M0,1 L7,4 L0,7" className="sc-head" />
          </marker>
        </defs>

        <line x1="20" y1="70" x2="600" y2="70" className="sc-axis" />
        <line x1="20" y1="64" x2="20" y2="76" className="sc-axis" />
        <line x1="600" y1="64" x2="600" y2="76" className="sc-axis" />

        <line
          x1="196"
          y1="70"
          x2="252"
          y2="70"
          className="sc-move"
          markerEnd="url(#sc-arrow)"
        />

        <circle cx="54" cy="70" r="5" className="sc-dot is-halt" />
        <circle cx="264" cy="70" r="5" className="sc-dot is-good" />
        <circle cx="566" cy="70" r="5" className="sc-dot is-good" />

        <text x="20" y="44" className="sc-name is-left">AI payroll</text>
        <text x="264" y="44" className="sc-name">Investment profiles</text>
        <text x="600" y="44" className="sc-name is-right">NAV reconciliation</text>

        <text x="20" y="104" className="sc-end">person on every output</text>
        <text x="600" y="104" className="sc-end is-right">runs alone</text>
      </svg>
      <figcaption>
        The arrow is the only setting that moved. A manager check came out once
        the corrections it was catching had stopped arriving.
      </figcaption>
    </figure>
  )
}

function TwoBuyers() {
  return (
    <figure className="diagram fig-fork reveal-el" tabIndex={0}>
      <svg
        viewBox="0 0 620 172"
        role="img"
        aria-label="One assumed buyer forks into two live routes, account managed and self-serve, with a third branch for SwagMagic ending short."
      >
        <text x="20" y="82" className="fk-label">one buyer, assumed</text>
        <line x1="150" y1="88" x2="232" y2="88" className="fk-line" />

        <path d="M232,88 C266,88 266,40 300,40" className="fk-line" />
        <line x1="300" y1="40" x2="452" y2="40" className="fk-line" />
        <circle cx="452" cy="40" r="4" className="fk-dot is-good" />
        <text x="466" y="44" className="fk-label">account managed</text>

        <path d="M232,88 C266,88 266,104 300,104" className="fk-line" />
        <line x1="300" y1="104" x2="452" y2="104" className="fk-line" />
        <circle cx="452" cy="104" r="4" className="fk-dot is-good" />
        <text x="466" y="108" className="fk-label">self-serve</text>

        <path d="M232,88 C258,88 258,148 284,148" className="fk-line is-halt" />
        <line x1="284" y1="148" x2="336" y2="148" className="fk-line is-halt" />
        <line x1="340" y1="141" x2="352" y2="155" className="fk-stop" />
        <line x1="352" y1="141" x2="340" y2="155" className="fk-stop" />
        <text x="366" y="152" className="fk-label is-halt">SwagMagic</text>
      </svg>
      <figcaption>
        Two live routes where the business had planned for one. The third
        depended on a person behind it for every order.
      </figcaption>
    </figure>
  )
}

function FormSplit() {
  const seg = [0, 1, 2, 3, 4]
  return (
    <figure className="diagram fig-form reveal-el" tabIndex={0}>
      <svg
        viewBox="0 0 620 148"
        role="img"
        aria-label="A new client fills one undivided form. A returning client fills the same form broken into segments, with only the last one left to complete."
      >
        <text x="20" y="26" className="fm-label">new client, every field</text>
        <rect x="20" y="36" width="584" height="18" className="fm-bar" />

        <text x="20" y="96" className="fm-label">
          returning client, new fields only
        </text>
        {seg.map((i) => (
          <rect
            key={i}
            x={20 + i * 119}
            y="106"
            width="109"
            height="18"
            className={i === 4 ? 'fm-bar is-fill' : 'fm-bar'}
          />
        ))}

      </svg>
      <figcaption>
        A returning client fills in only the new fields. The bars show the
        form.
      </figcaption>
    </figure>
  )
}

const PRIMITIVES = [
  { key: 'evals', name: 'Evals', note: 'no cheap re-run' },
  { key: 'cost', name: 'Cost', note: 'tokens never sent' },
  { key: 'escalation', name: 'Escalation', note: 'raised until cleared' },
  { key: 'memory', name: 'Memory', note: 'corrections written back' },
]

function FourPrimitives() {
  const mark = {
    // three assertions, repeating
    evals: <g><line x1="-14" y1="-10" x2="-14" y2="10" /><line x1="-4" y1="-10" x2="-4" y2="10" /><line x1="6" y1="-10" x2="6" y2="10" /><line x1="16" y1="-4" x2="16" y2="10" /></g>,
    // a step down before anything is spent
    cost: <g><polyline points="-16,-8 -2,-8 -2,4 14,4" fill="none" /></g>,
    // raised, and it stays raised
    escalation: <g><line x1="-8" y1="-12" x2="-8" y2="12" /><path d="M-8,-12 L10,-6 L-8,0" fill="none" /></g>,
    // back around into the next run
    memory: <g><path d="M12,-6 A12,12 0 1 0 12,6" fill="none" /><path d="M6,1 L12,7 L18,1" fill="none" /></g>,
  }
  return (
    <figure className="diagram fig-marks reveal-el" tabIndex={0}>
      <svg
        viewBox="0 0 620 116"
        role="img"
        aria-label="Four primitives: evals, cost, escalation and memory."
      >
        {PRIMITIVES.map((p, i) => (
          <g key={p.key} transform={`translate(${78 + i * 155}, 34)`}>
            <g className="mk">{mark[p.key]}</g>
            <text y="44" className="mk-name">
              {p.name}
            </text>
            <text y="64" className="mk-note">
              {p.note}
            </text>
          </g>
        ))}
      </svg>
    </figure>
  )
}

const DRIVERS = [
  ['penalty exposure', 'rules existed, mistakes cost'],
  ['capacity', 'a backlog, orders turned away'],
  ['auditability', 'needed a trail, not a model'],
]

function ThreeDrivers() {
  return (
    <figure className="diagram fig-drivers reveal-el" tabIndex={0}>
      <svg
        viewBox="0 0 620 132"
        role="img"
        aria-label="The three areas in the order they were picked: penalty exposure first, then capacity, then auditability."
      >
        {DRIVERS.map(([name, why], i) => (
          <g key={name} transform={`translate(${104 + i * 206}, 0)`}>
            <text y="42" className="dv-num">
              {`0${i + 1}`}
            </text>
            <line x1="-46" y1="58" x2="46" y2="58" className="dv-rule" />
            <text y="84" className="dv-name">
              {name}
            </text>
            <text y="104" className="dv-note">
              {why}
            </text>
          </g>
        ))}
      </svg>
      <figcaption>
        Three areas, three different reasons, in the order they were taken.
      </figcaption>
    </figure>
  )
}

function Stamp({ tone, children }) {
  return (
    <span className="stamp" data-tone={tone}>
      {children}
    </span>
  )
}

const CASES = [
  {
    id: 'profiles',
    fig: 'hub',
    figLabel: 'Line figure: a hub with tiles around it, for agents working around one record.',
    opener: 'A multi-agent workflow that assembles investment profiles for pitches, with a person checking the facts before anything is built.',
    key: { value: '12h → 90 min', note: 'to assemble a short profile' },
    summary: [
      ['Problem', 'Short profiles for multi-million dollar pitches took twelve hours to assemble from a legacy CRM, and a wrong figure in one has a price.'],
      ['Decision', 'Read from the record through a custom MCP server. Every figure resolves to a source record; unsourced claims are held for human review. Two research agents, a collator and a checker, then a person, then the deck.'],
      ['Result', 'Twelve hours to ninety minutes, with token use down about 40%.'],
    ],
    contents: '12 hours → 90 minutes',
    title: 'Multi-Agent Investment Profiles',
    stamp: { tone: 'delivered', label: 'Delivered' },
    meta: 'EPIC Investment Partners · 2024–',
    diagram: 'mcp',
    time: {
      label: 'Time to assemble a short profile',
      beforeLabel: '12 hours',
      afterLabel: '90 minutes',
      ratio: 0.125,
    },
    body: [
      {
        lead: 'The problem.', g: 1,
        text: ' Short investment profiles for multi-million dollar pitches took twelve hours to assemble, with the underlying data sitting in a legacy CRM. The first version read that data from a PDF exported from the CRM, so its figures could not be traced back to a source record and the output could not be trusted unread.',
      },
      {
        lead: 'The constraint that shaped everything.', g: 1,
        text: ' This is a document where a wrong figure is not a formatting error.',
      },
      {
        lead: 'The decision.', g: 2,
        text: ' I replaced the PDF ingestion with a custom Model Context Protocol server on internal infrastructure, integrating the CRM over REST against an OpenAPI spec, so the workflow reads from the record rather than from the model’s memory. Two rules carry the rest: every number is pulled and verified twice, independently, and any number without a citation behind it is flagged rather than written. Prompt routing and context-window optimisation cut token usage by around 40%.',
      },
      {
        lead: 'The shape of it.', g: 2,
        text: ' Two research agents, one for financial detail and one for people, the second wired to Apify. A collator merges their output into a single source of truth. A checker verifies every citation and reviews the flags the research agents raised. A person then reviews content and facts, and only after that does a presentation agent build the deck. After QA, a director agent takes the directors’ feedback on the finished output; after roughly thirty runs it carries most of it.',
      },
      { lead: 'Result.', g: 3, text: ' Twelve hours to ninety minutes.' },
      {
        lead: 'What I take from it.', g: 3,
        text: ' The gate is a design decision, not a safety layer. At the start no figure reached a director that a person had not verified. The final agent took directors’ feedback across runs until the changes they asked for dropped sharply, and the manager review that sat before them came out. Autonomy moved where it was earned and held where it was not.',
      },
    ],
  },
  {
    id: 'kyc',
    fig: 'loupe',
    figLabel: 'Line figure: a stand loupe over a ruled sheet, for reading forms field by field.',
    opener: 'Choosing which model reads KYC forms in production, scored against the operations team’s own work.',
    key: { value: '10×', note: 'KYC capacity, with no added headcount' },
    summary: [
      ['Problem', 'Forms were keyed in by hand at about fifteen minutes each. A team of five cleared around thirty a day, with a backlog behind them.'],
      ['Decision', 'A golden set came first: 50 documents and 5,000+ field-level comparisons across six models. Google Document AI with Gemini Flash won on cost, effectiveness and accuracy together.'],
      ['Result', 'Capacity went from 30 to 300+ forms a day across 12 document types, and manual entry fell to under three minutes a form.'],
    ],
    contents: '30/day → 300+ capacity',
    title: 'KYC Extraction: Choosing the Model',
    stamp: { tone: 'delivered', label: 'Delivered' },
    meta: 'EPIC Investment Partners · 2024–',
    time: {
      label: 'KYC forms processed per day',
      beforeLabel: '30/day',
      afterLabel: '300+/day capacity',
      beforeRatio: 0.1,
      ratio: 1,
    },
    body: [
      {
        lead: 'The problem.', g: 1,
        text: ' KYC forms were keyed in by hand, around fifteen minutes each. Any model could plausibly do the extraction. The question was which one to put into production, and how to know rather than guess.',
      },
      {
        lead: 'How I decided to find out.', g: 1,
        text: ' A golden dataset, built before any model was chosen: 50 documents, 100+ fields each, scored field by field against the operations team\u2019s own manual extraction. That is 5,000+ field-level comparisons, and it made the question answerable instead of arguable.',
      },
      {
        lead: 'The field.', g: 1,
        text: ' Six frontier models, benchmarked through OpenRouter: ChatGPT, Claude Sonnet, Grok, Gemini, Kimi and GLM.',
      },
      {
        lead: 'The decision.', g: 2,
        text: ' Google Document AI with Gemini Flash. Chosen on cost, effectiveness and accuracy together rather than accuracy alone: at this volume the difference between models is paid every single day, and a marginally better score is not worth an unbounded bill.',
      },
      {
        lead: 'Result.', g: 3,
        text: ' In production across 12 document types. The five-person team was clearing about thirty forms a day; capacity is now over three hundred a day with no added headcount, and actual run-rate sits at seven to eight hundred a week against real demand. Manual entry per form fell from fifteen minutes to under three. Clean-pass runs above 90% on UK English-language documents and around 70% on German, French and Swiss ones; the rest are handled by hand.',
      },
      {
        lead: 'What I take from it.', g: 3,
        text: ' Build the golden set before picking the model. Once the scoring is fixed and public, model choice stops being a matter of taste and becomes a matter of arithmetic, and the arithmetic usually includes a cost column that the benchmark leaderboards leave out.',
      },
    ],
  },
  {
    id: 'nav',
    fig: 'sieve',
    figLabel: 'Line figure: stacked sieves over a pan, for rules filtering mismatches before an agent sees them.',
    opener: 'Reconciling fund NAV across four data feeds, with rules first and an agent only where the rules fail.',
    key: { value: '90%', note: 'of mismatches cleared unattended' },
    summary: [
      ['Problem', 'Reconciliation ran across four source feeds and took four hours a cycle, and a mistake carries penalty exposure.'],
      ['Decision', 'Rule lookups clear the standard mismatches. An investigation agent runs only when a rule fails, and flags a likely cause for a person to review. It never resolves anything on its own.'],
      ['Result', '90% of mismatches clear unattended and the cycle went from four hours to thirty minutes. 70% of the escalations are approved as they stand.'],
    ],
    contents: '90% unattended',
    title: 'Agentic NAV Reconciliation',
    stamp: { tone: 'delivered', label: 'Delivered' },
    meta: 'EPIC Investment Partners · 2024–',
    diagram: 'nav',
    time: {
      label: 'Reconciliation cycle',
      beforeLabel: '4 hours',
      afterLabel: '30 minutes',
      ratio: 0.125,
    },
    body: [
      {
        lead: 'The problem.', g: 1,
        text: ' NAV reconciliation ran across four source data feeds and took four hours a cycle. A mistake here carries penalty exposure.',
      },
      {
        lead: 'The option I rejected.', g: 2, cue: 'The option I rejected:',
        text: ' Put an LLM across every mismatch. Most NAV mismatches are deterministic. Sending them through a probabilistic system costs more, runs slower, and produces a worse audit trail for the cases that were never ambiguous.',
      },
      {
        lead: 'The decision.', g: 2, cue: 'The decision:',
        text: ' Hybrid, with the cheap path first. Structured rule lookups resolve standard mismatches. Only on rule failure does an investigation agent activate: semantic reasoning over Pinecone vector embeddings, determining the likely cause of the mismatch. It flags findings for human review. It does not auto-resolve.',
      },
      {
        lead: 'Result.', g: 3,
        text: ' Ninety percent of mismatches clear unattended. The remaining ten reach a person with a likely cause already attached, and 70% of those are approved as they stand. Cycle time went from four hours to thirty minutes. Output quality spot-checked via LLM-as-judge review. These are operational figures from running the system, not a formal audited evaluation.',
      },
      {
        lead: 'What I take from it.', g: 3,
        text: ' Autonomy is cheapest where the answer was never ambiguous. Rules take those cases, the model takes the ones needing judgment, and a person sees only what neither settled.',
      },
    ],
  },
  {
    id: 'portal',
    fig: 'exploded',
    figLabel: 'Line figure: an app window pulled apart into layers, for a form split into smaller pieces.',
    opener: 'A change to how returning Legalads clients add a service, found by asking them what was in the way.',
    key: { value: 'Up to 50/day', note: 'peak orders on the new services, fulfilled by a team of three' },
    summary: [
      ['Problem', 'Returning clients had to fill in a whole new form to add a service they had mostly described before, and it kept them from ordering more.'],
      ['Decision', 'More than 40 solicitor interviews and a competitor review shaped the new services and their pricing. The portal moved from form-filling to case management: a returning client gives only what is new, with vendor APIs, mailing and reply automation behind it.'],
      ['Result', 'The new services run at up to 50 orders a day at peak. A team of three fulfils every order, the new volume included, with no added headcount.'],
    ],
    contents: 'up to 50 orders/day',
    title: 'Client Portal',
    stamp: { tone: 'delivered', label: 'Delivered' },
    meta: 'Legalads (EPIC Investment Partners) · 2024–',
    body: [
      {
        lead: 'Where it came from.', g: 1,
        text: ' More than 40 solicitor interviews, and close to a hundred more clients reached by email. None of it was measuring adoption. It was collating what was in the way.',
      },
      {
        lead: 'What they told us.', g: 1,
        text: ' Returning clients were filling out a whole new form to add a service they had already given us most of the information for. It was not a complaint about the product. It was the reason they were not ordering more.',
      },
      {
        lead: 'The decision.', g: 2,
        text: ' Break the forms into smaller pieces and ask a returning client only for what is new. The work was in the flow rather than the interface.',
      },
      {
        lead: 'Result.', g: 3,
        text: ' A returning client can add a service without starting again. The portal became a case management system, with vendor APIs, mailing and reply automation behind it, and the new services, priced from the interviews and a competitor review, run at up to 50 orders a day at peak. A team of three fulfils every order, the new volume included, with no added headcount.',
      },
      {
        lead: 'The second thing those calls produced.', g: 3, cue: 'Also from those calls:',
        text: ' Two more services now on the roadmap, a will search and a crypto liability check, both raised by clients rather than by us.',
      },
      {
        lead: 'What I take from it.', g: 3,
        text: ' The upsell problem was not a pricing or positioning problem. It was six minutes of re-typing.',
      },
    ],
  },
  {
    id: 'eshops',
    fig: 'basket',
    figLabel: 'Line figure: a wire basket, for a self-service store.',
    opener: 'A self-service gifting store for corporate buyers who wanted control, built in place of a portal that needed a person behind every order.',
    key: { value: '$600K', note: 'incremental monthly revenue within six months (2024)' },
    summary: [
      ['Problem', 'Corporate gifting ran as an account-managed business, with a person on our side behind every order.'],
      ['Decision', 'More than 25 customer discovery interviews showed two kinds of buyer. E-Shops gave the self-directed one a white-labelled store, with account management still inside it. SwagMagic, which depended on the team handling everything, was killed.'],
      ['Result', '30% adoption among top-tier enterprise accounts, and $600K incremental monthly revenue within six months (2024).'],
    ],
    contents: 'self-serve, 30% adoption',
    title: 'E-Shops / SwagMagic',
    stamps: [
      { tone: 'delivered', label: 'E-Shops delivered' },
      { tone: 'halted', label: 'SwagMagic killed' },
    ],
    meta: 'SnackMagic / Stadium · 2020–24',
    body: [
      {
        lead: 'The assumption.', g: 1, cue: 'The assumption:',
        text: ' Corporate gifting was an account-managed business. A customer told us what they wanted and a person on our side made it happen: orders by email, fulfilment by phone, a human in every loop.',
      },
      {
        lead: 'What discovery showed.', g: 1,
        text: ' More than 25 customer discovery interviews. Some customers do want to be reached out to and have things handled for them. Others want control, and would rather set things up themselves than raise a request with anyone. One buyer, we thought. Two buyers, it turned out.',
      },
      {
        lead: 'The decision.', g: 2,
        text: ' Build E-Shops for the self-directed buyer: a white-labelled self-service store where a company places orders and sends invites itself, with account management still available inside it for the customers who want that. SwagMagic, a simpler ordering portal that depended on the customer team handling everything behind it, was killed. That was not one person’s call. The interviews made it.',
      },
      {
        lead: 'Result.', g: 3,
        text: ' 30% adoption among top-tier enterprise accounts, and $600K incremental monthly revenue within six months (2024).',
      },
      {
        lead: 'What I take from it.', g: 3,
        text: ' We had not built the wrong product. We had assumed one customer where there were two, and asking was cheaper than the assumption.',
      },
    ],
  },
  {
    id: 'payroll',
    fig: 'plug',
    figLabel: 'Line figure: a plug that stops short of its socket, for an AI build with no access to its source data.',
    opener: 'An AI approach to payroll enquiries that I stopped when its eval missed the threshold, replaced by a rule-based tracker.',
    key: { value: '53%', note: 'eval pass rate, against a 70% threshold set before the build' },
    summary: [
      ['Problem', 'Enquiries arrived as scattered email and took three days to close by hand. There was no API access to the payroll system.'],
      ['Decision', 'The pass threshold was 70%, written down before the build. After a full data cleanup the eval capped at 53%, so I killed the AI approach and shipped a rule-based, human-in-the-loop tracker.'],
      ['Result', 'Enquiries now close in one to two days instead of three.'],
    ],
    contents: '3 days → 1–2',
    title: 'AI Payroll Automation',
    stamp: { tone: 'halted', label: 'Killed' },
    team: 'EPIC Investment Partners · 2024– · 2–3 engineers, 1 designer, 1 QA',
    figure: true,
    time: {
      label: 'Time to close an enquiry',
      beforeLabel: '3 days',
      afterLabel: '1–2 days',
      ratio: 0.5,
    },
    body: [
      {
        lead: 'The problem.', g: 1,
        text: ' Payroll enquiries arrived as unstructured email, scattered across mailboxes and buried in reply chains. Every one was resolved by hand, averaging three days to close.',
      },
      {
        lead: 'What the evidence said.', g: 1,
        text: ' The eval ran one company’s enquiries over a single month: payroll data for 200+ employees, up to five fields each. The sources were a legacy payroll system, scattered email threads the agent had to scan, and several badly formatted Excel files. No API access, so nothing could be read at source. The 70% pass threshold was fixed in writing before the build started. After a full data-cleanup pass the eval capped at 53%. The failures were not prompt failures: the model was filling gaps because the input frequently did not hold the answer.',
      },
      {
        lead: 'The decision.', g: 2,
        text: ' I killed the AI approach and shipped a rule-based, human-in-the-loop system instead: the Payroll Enquiry Tracker. Deterministic routing rules, and an interface that walks the requester through the flow so the enquiry arrives complete and never leaves the system.',
      },
      {
        lead: 'Result.', g: 3,
        text: ' Enquiries now close in one to two days, against a previous average of three. None of that came from a model. It came from writing down the rules and fixing the path the user was already on.',
      },
      {
        lead: 'What I take from it.', g: 3,
        text: ' The threshold did its job. It was fixed before the build, so 53% against 70% was a clear answer rather than a negotiation, and the work was being willing to read it. The expensive lesson sat upstream of the model. Every failure traced back to ingestion: no pipeline, and data arriving scattered across a legacy system, mailboxes and malformed spreadsheets. Ingestion is the deciding factor in AI automation. No amount of prompting or model selection compensates for a pipeline that was never built.',
      },
    ],
  },
]

const WORK = [
  {
    name: 'GenAI KIIDs/PRIIPs generator',
    meta: 'EPIC Investment Partners · 2024–',
    text: ' UCITS compliance drafting, 2 hours to 30 minutes per document, across 50+ fund documents.',
    stamps: [{ tone: 'delivered', label: 'Delivered' }],
  },
  {
    name: 'Whittard Analytics Dashboard',
    meta: 'EPIC portfolio company · 2024–',
    text: ' Consolidated retail, stock-planning and warehouse data into one Databricks source of truth with a LangChain NL-to-SQL layer, replacing per-team spreadsheets across procurement, warehouse, stores and shipment. It informs seven-figure (GBP) stock decisions. A TimesFM forecasting layer is approved for production; on the public M5 benchmark it showed 16–24% lower error than the best traditional baseline.',
    stamps: [
      { tone: 'delivered', label: 'Delivered' },
      { tone: 'delivered', label: 'TimesFM approved for production' },
    ],
  },
  {
    name: 'Corporate Pay Flow',
    meta: 'EPIC Investment Partners · 2024–',
    text: ' An internal payment platform for the corporate services team, handling hundreds of thousands of GBP a day across Europe, India and the USA: invoice ingestion, account verification and payment execution over SWIFT, with automated invoice capture. Payment processing time down about 30%.',
    stamps: [{ tone: 'delivered', label: 'Delivered' }],
  },
  {
    name: 'Monolith to microservices',
    meta: 'Legalads (EPIC Investment Partners) · 2024–',
    text: ' Legacy PHP to event-driven Node.js, phased zero-downtime. 3× API concurrency, 50 to 150+ concurrent requests.',
    stamps: [{ tone: 'halted', label: 'In progress' }],
  },
  {
    name: 'AppSec and third-party audit',
    meta: 'EPIC Investment Partners · 2024–',
    text: ' Established the firm’s first AppSec process; initiated and drove a third-party VAPT and SOC 2 / GDPR review to completion.',
    stamps: [{ tone: 'delivered', label: 'Delivered' }],
  },
  {
    name: 'AI Personalization Engine',
    meta: 'SnackMagic / Stadium · 2020–24',
    text: ' Collaborative-filtering recommender built from scratch in 12 weeks. AOV $45 to $55, a 22% lift, and $300K incremental monthly revenue (2024), validated over an 8-week A/B test, 15,000 users per cohort, at 95% confidence.',
    stamps: [{ tone: 'delivered', label: 'Delivered' }],
  },
]

const SCOPE = [
  { key: 'Reporting', value: 'Direct to UK Managing Director. CEO skip-level.' },
  {
    key: 'Team',
    value:
      'Leads a 12-person cross-functional squad across engineering, data, QA and design. 2 direct reports: a product analyst and an AI developer.',
  },
  {
    key: 'Hiring',
    value:
      'Hired 6–7 people, including all of EPIC’s QA and product hires and about half the development team.',
  },
  {
    key: 'P&L',
    value:
      'Legalads, an EPIC-acquired solicitor SaaS subsidiary. £8M ARR, 1,000+ solicitor firm customers. Mandate to £10M over 18 months.',
    stamp: { tone: 'halted', label: 'In progress' },
  },
  {
    key: 'Forum',
    value:
      'Presents technical initiatives to a fortnightly leadership forum.',
  },
  {
    key: 'Firm-wide',
    value: 'AI governance and enablement. Forward-deployed with business teams.',
  },
  {
    key: 'Programme impact',
    value:
      'Automation across investment, reconciliation, KYC and compliance work freed 5 engineering FTEs for redeployment. Estimated ~£50–60K a year in operational savings.',
  },
]

const TIMELINE = [
  {
    when: 'Jul 2024 – now',
    org: 'EPIC Investment Partners',
    where: 'UK firm · remote, with GCC office access in Noida',
    role: 'Senior Technical Product Manager (AI Platform)',
    note: 'Founding Product Manager: set up the product function, PM process and AI governance from scratch.',
  },
  {
    when: 'Feb 2020 – Jun 2024',
    org: 'SnackMagic / Stadium',
    where: 'US startup · remote, with GCC office access in Delhi',
    role: 'Product Manager, Growth & New Revenue',
    note: 'Previously Associate PM & QA Lead (Feb 2020 – Dec 2022). Employee #8; the company raised a $15M Series A at a $100M+ valuation and grew to 120+ people. Managed and mentored product analysts and associate PMs.',
  },
  {
    when: 'Dec 2025 – Dec 2027',
    org: 'IIM Kozhikode',
    where: 'Product Management, AI & Strategy · in progress',
    role: 'Executive MBA (EPGP)',
    note: 'Also Certified Scrum Product Owner (CSPO), Scrum Alliance. Before that, B.Tech in Electronics & Communication, JIIT Noida (2016 – 2020).',
  },
]

/* Years in product, counted from Feb 2020 when the page loads, so the
   figure is always true: "nearly 7 years" until Feb 2027, then "7+ years". */
function productYears(now = new Date()) {
  const months = (now.getFullYear() - 2020) * 12 + now.getMonth() - 1
  const years = Math.floor(months / 12)
  return months % 12 >= 9 ? `nearly ${years + 1} years` : `${years}+ years`
}

const STATS = [
  { value: '90%', note: 'of NAV mismatches cleared unattended', href: '#nav' },
  { value: '12h → 90m', note: 'to assemble an investment profile', href: '#profiles' },
  { value: '10×', note: 'KYC capacity, with no added headcount', href: '#kyc' },
  { value: '$0 → $20M', note: 'ARR in eight months at SnackMagic, where I joined as employee #8', href: '#background' },
]

const ESSAY = [
  'The interesting question about an AI feature is almost never whether the model can do it. Given enough scaffolding it usually can, on a good day, in a demo. The question is whether the thing you build will still be worth running in two years, and who is going to keep it alive.',
  'I am the first product manager EPIC Investment Partners has had. Part of that job was writing down what an AI system has to prove before an operations team is allowed to act on its output. The starting position is that the model drafts and a person approves, and that is where every system begins. It is not a uniform policy. How much a system decides on its own is set per system, against what that system is allowed to get wrong, and it moves when the evidence says it has been earned.',
  'That rule is not there because the models are weak. It is there because the cost of a wrong figure in a fund document is not symmetrical with the cost of a slower one.',
  'The second rule is harder to hold, because it disappoints people: most workflows that look like AI problems are not.',
  'The payroll build above is the example: the evidence settled it before anyone’s feelings were involved, and what shipped instead had no model in it.',
  'The part worth taking from that is not the number. It is what the alternative would have cost. To force the model over the line we would have had to build scaffolding around it: extraction heuristics, fallback rules, a correction interface, some notion of confidence, and an eval suite to keep the whole arrangement honest. All of that is real software. It has to be maintained, re-tuned when a vendor deprecates a model, re-evaluated when the data drifts, and explained to every new person who inherits it.',
  'A complicated system solving a simple problem is not a clever outcome. It is a liability with a long tail, and the tail is usually paid by whoever comes after you.',
  'The third rule follows from the second, and I hold it as a principle rather than a war story: sometimes the correct decision is to wait.',
  'The capability curve is steep at the moment. A workflow that today needs six pieces of custom scaffolding to reach an acceptable pass rate may need one, or none, in a year, when the models handle natively what you are currently propping up. Build the elaborate version now and you own it. You will still own it after the capability lands and quietly makes it redundant.',
  'Waiting is not the same as doing nothing. The deterministic system that solves the problem today is not a consolation prize: it is a smaller surface with fewer failure modes, and if the models later get good enough to take more of it, that is a far cleaner thing to extend than a pile of workarounds would have been. I would rather inherit that than a scaffold built to prop up a capability that arrived a year later anyway.',
  'What this looks like day to day is fairly mundane. Write the pass threshold down before the eval runs, where other people can see it, because a threshold agreed afterwards is a negotiation, and the negotiation tends to end with the model shipping. Run the cheap deterministic path first and treat the model as an escalation rather than a front door. Make human approval an explicit design decision about which claims the system is permitted to assert on its own.',
  'And be willing to say not yet. That is the one that is genuinely hard, because from the outside it can look like a lack of ambition, and it always costs you the demo.',
  'The AI work I am most confident about is not the most sophisticated. It is the part that is still running, unattended, that nobody has had to come back and rescue.',
]

function ThresholdFigure() {
  return (
    <figure className="figure reveal-el">
      <p className="figure-value">53%</p>
      <figcaption className="figure-caption">
        Eval pass rate after the data-cleanup pass.
      </figcaption>
      <div className="track">
        <div className="fill" />
        <div className="threshold" />
      </div>
      <div className="figure-scale">
        <span>0%</span>
        <span>100%</span>
      </div>
      <p className="threshold-note">
        The vertical rule is the 70% ship threshold, set in writing before the
        build started.
      </p>
    </figure>
  )
}

const RESUME = './resume/Vishal_Diwan_Resume.pdf'

const ZONES = [
  ['Vishal Diwan', '.masthead'],
  ['Background', '#background'],
  ['Case studies', '#cases'],
  ['How I work', '#how'],
  ['Selected work', '#work'],
  ['Writing', '#writing'],
  ['Contact', '#contact'],
]

function Stamps({ c }) {
  const list = c.stamps || [c.stamp]
  return (
    <span className="case-stamps">
      {list.map((st) => (
        <Stamp tone={st.tone} key={st.label}>
          {st.label}
        </Stamp>
      ))}
    </span>
  )
}

/* A case study reads as a summary first: what was wrong, the call, what
   happened, and one number. Everything else, the diagram and the full
   account, sits behind "Read the full case". Nothing was cut. */
function CaseStudy({ c }) {
  return (
    <article className="case" id={c.id}>
      <div className="case-headblock">
        <div className="case-head">
          <h3>{c.title}</h3>
          <Stamps c={c} />
        </div>
        <p className="case-team">{c.team || c.meta}</p>
        <p className="case-opener">{c.opener}</p>
      </div>

      <aside className="case-aside">
        <p className="case-key">
          <span className="case-key-value">{c.key.value}</span>
          <span className="case-key-note">{c.key.note}</span>
        </p>
        <CaseFigure name={c.fig} label={c.figLabel} />
        {c.time ? <TimeBar {...c.time} /> : null}
      </aside>

      <div className="case-bodyblock">
        <dl className="case-sum">
          {c.summary.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <details className="more case-more">
          <summary>Read the full case</summary>
          {c.figure ? <ThresholdFigure /> : null}
          {c.diagram === 'nav' ? <NavDiagram /> : null}
          {c.diagram === 'mcp' ? <McpDiagram /> : null}
          {c.id === 'eshops' ? <TwoBuyers /> : null}
          {c.id === 'portal' ? <FormSplit /> : null}
          <div className="case-body">
            {GROUPS.map(([g, label]) => {
              const parts = c.body.filter((p) => p.g === g)
              if (!parts.length) return null
              return (
                <p key={g}>
                  <b>{label}</b>
                  {parts.map((p) => (
                    <span key={p.lead}>
                      {p.cue ? <i className="cue">{' ' + p.cue}</i> : null}
                      {p.text}
                    </span>
                  ))}
                </p>
              )
            })}
          </div>
        </details>
      </div>
    </article>
  )
}

function App() {
  const progressRef = useRef(null)
  const [zone, setZone] = useState('Vishal Diwan')
  const [active, setActive] = useState(null)

  useEffect(() => {
    const root = document.documentElement
    root.classList.add('reveal-ready')

    // .in only starts the small draw-ins (bars, curves, glyphs). No content
    // is ever hidden while it waits for this.
    const els = Array.from(document.querySelectorAll('.reveal-el'))
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const revealAll = () => els.forEach((el) => el.classList.add('in'))

    let observer
    let safety
    if (reduce || typeof IntersectionObserver === 'undefined') {
      revealAll()
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in')
              observer.unobserve(entry.target)
            }
          })
        },
        { rootMargin: '0px 0px -10% 0px', threshold: 0.05 },
      )
      els.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) {
          el.classList.add('in')
        } else {
          observer.observe(el)
        }
      })
      safety = window.setTimeout(revealAll, 4000)
    }

    const parallax = reduce ? [] : Array.from(document.querySelectorAll('[data-parallax]'))
    const cases = Array.from(document.querySelectorAll('.case'))
    let ticking = false

    const paint = () => {
      ticking = false
      const vh = window.innerHeight
      const bar = progressRef.current
      if (bar) {
        const max = document.body.scrollHeight - vh
        const p = max > 0 ? Math.min(window.scrollY / max, 1) : 0
        bar.style.transform = `scaleX(${p})`
      }

      let current = ZONES[0][0]
      ZONES.forEach(([name, sel]) => {
        const el = document.querySelector(sel)
        if (el && el.getBoundingClientRect().top < vh * 0.55) current = name
      })
      setZone(current)

      // The case whose heading has passed the upper part of the screen
      // is the one being read.
      let reading = null
      cases.forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.top < vh * 0.45 && r.bottom > vh * 0.2) reading = el.id
      })
      setActive(reading)

      const mid = vh / 2
      parallax.forEach((el) => {
        const rect = el.getBoundingClientRect()
        if (rect.bottom < -200 || rect.top > vh + 200) return
        el.style.transform = `translateY(${((rect.top - mid) / mid) * -9}px)`
      })
    }

    const onScroll = () => {
      if (ticking) return
      ticking = true
      window.requestAnimationFrame(paint)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      if (observer) observer.disconnect()
      if (safety) window.clearTimeout(safety)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      root.classList.remove('reveal-ready')
    }
  }, [])

  return (
    <div className="page">
      <PaperGrain />
      <HeroGlow />
      <div className="progress" ref={progressRef} aria-hidden="true" />
      <div className="runhead">
        <div className="runhead-left">
          <Monogram />
          <a href="#top" aria-hidden="true" tabIndex={-1} className="runhead-zone">
            {zone}
          </a>
        </div>
        <nav className="runhead-nav" aria-label="Quick links">
          <a href="#cases">Cases</a>
          <a href="#scope">Scope</a>
          <a href="#contact">Contact</a>
          <a href={RESUME} target="_blank" rel="noreferrer">
            Résumé
          </a>
        </nav>
      </div>

      <header className="masthead" id="top">
        <Motif src={ROSETTE} x={505} top={30} size={280} mode="spin" dur={210} opacity={0.5} />
        <div className="wrap hero">
          <div className="hero-text">
            <h1>Vishal Diwan</h1>
            <p className="positioning">
              I put AI into production where a wrong figure has a price, and
              decide how much of it runs unattended.
            </p>
            <p className="role">
              <span className="role-line">
                Senior Technical Product Manager (AI Platform), EPIC Investment
                Partners · {productYears()} in product, fintech and regtech
              </span>
              <span className="role-line">
                Reports to the UK Managing Director · leads a 12-person squad
                and the Legalads P&amp;L (£8M ARR)
              </span>
              <span className="role-line role-where">
                Noida, India · open to relocation, hybrid or remote · 30 days’ notice
              </span>
            </p>
            <p className="hero-links">
              <a href="#cases">Case studies</a>
              <a href={RESUME} target="_blank" rel="noreferrer">
                Résumé (PDF)
              </a>
              <a href="#contact">Contact</a>
            </p>
          </div>
          <div className="hero-art">
            <Field />
          </div>
        </div>
        <div className="wrap">
          <ul className="stats" aria-label="Results at a glance">
            {STATS.map((st) => (
              <li key={st.value}>
                <a href={st.href}>
                  <span className="stat-value">{st.value}</span>
                  <span className="stat-note">{st.note}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </header>
      <main>

      <div className="wrap">
        <Curve index={0} />
      </div>

      <section className="section" id="background">
        <div className="wrap sec-grid">
          <div className="rail">
            <h2 className="section-title">Background</h2>
          </div>
          <div className="content">
            <div className="split">
              <div className="prose">
                <p>
                  In 2020 I joined a US-headquartered lunch-delivery startup as
                  employee number eight, working from Delhi. Two months in, the
                  pandemic ended the lunches; we pivoted to corporate gifting,
                  and the company went from zero to $20M ARR in eight months. I
                  grew from Associate PM and QA lead into Product Manager,
                  shipping four products from nothing and building the release
                  and testing infrastructure along the way.
                </p>
                <p>
                  In 2024 I became the first Product Manager in EPIC Investment
                  Partners’ history: a UK fund administration business with
                  decades of operating history and no product function. Speed
                  was not the constraint here. Being wrong was.
                </p>
                <p className="pull">
                  That is where the AI work started, and the question under all
                  of it is the same: how much of this should run without a
                  person watching.
                </p>
              </div>
              <ol className="timeline" aria-label="Roles and education">
                {TIMELINE.map((t) => (
                  <li key={t.org}>
                    <p className="tl-when">{t.when}</p>
                    <p className="tl-role">{t.role}</p>
                    <p className="tl-org">{t.org}</p>
                    <p className="tl-note">
                      {t.where}. {t.note}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="scope" id="scope">
              <h3 className="sub-title">Scope of the current role</h3>
              <div className="scope-rows">
                {SCOPE.map((row) => (
                  <div className="scope-row" key={row.key}>
                    <p className="scope-key">{row.key}</p>
                    <p className="scope-val">
                      {row.value}
                      {row.stamp ? (
                        <Stamp tone={row.stamp.tone}>{row.stamp.label}</Stamp>
                      ) : null}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap">
        <Curve index={2} />
      </div>

      <section className="section" id="cases">
        <div className="wrap sec-grid">
          <div className="rail">
            <div className="rail-sticky">
              <h2 className="section-title">Case studies</h2>
              <nav id="contents" aria-label="Case studies">
                <ol className="case-nav">
                  {CASES.map((c) => {
                    const tone = (c.stamps ? c.stamps[0] : c.stamp).tone
                    return (
                      <li key={c.id}>
                        <a
                          href={`#${c.id}`}
                          aria-current={active === c.id ? 'true' : undefined}
                        >
                          <span className="case-nav-dot" data-tone={tone} aria-hidden="true" />
                          <span className="case-nav-name">{c.title}</span>
                          <span className="case-nav-result">{c.contents}</span>
                        </a>
                      </li>
                    )
                  })}
                </ol>
              </nav>
            </div>
          </div>
          <div className="content">
            {CASES.map((c) => (
              <CaseStudy c={c} key={c.id} />
            ))}
          </div>
        </div>
      </section>

      <div className="wrap">
        <Curve index={1} />
      </div>

      <section className="section" id="how">
        <div className="wrap sec-grid">
          <div className="rail">
            <h2 className="section-title">How I work</h2>
          </div>
          <div className="content">
            <ul className="principles reveal-el">
              {PRINCIPLES.map((p, i) => (
                <li className="principle" key={p.line}>
                  <Glyph seed={i + 3} />
                  <div>
                    <p className="principle-line">{p.line}</p>
                    <p className="principle-note">{p.note}</p>
                  </div>
                </li>
              ))}
            </ul>
            <AutonomyScale />

            <h3 className="sub-title">How the work got chosen</h3>
            <div className="prose">
              <p>
                None of this started as an AI project. It started as a programme
                to review and automate administration processes across three
                areas of the business, and the interesting decisions were about
                which three and in what order. Most results here are time
                figures, because in this business the binding constraint is what
                a mistake costs.
              </p>
            </div>
            <ThreeDrivers />
            <div className="trio">
              <p>
                <b>Penalty exposure first.</b> Reconciliation was picked because
                rules already existed and people were checking against them by
                hand, copy-pasting between sources into spreadsheets. The work
                was well defined and the cost of getting it wrong was high. That
                combination is the strongest case for automation there is.
              </p>
              <p>
                <b>Then capacity.</b> Onboarding checks were the bottleneck,
                with a backlog and orders turned away for lack of throughput.
                Here volume was the point.
              </p>
              <p>
                <b>Then auditability.</b> Payroll processing is client-facing
                service work. It is still largely manual, deliberately. What it
                needed was an audit trail.
              </p>
            </div>
            <details className="more">
              <summary>How decisions get made week to week</summary>
              <div className="prose">
                <p>
                  Three areas, three different reasons, each stated before the
                  build. Roadmap and KPIs are set quarterly. In practice
                  priorities move on a two-week cycle, which is why the team
                  works in sprints against a quarterly frame. Every technical
                  initiative goes to a fortnightly leadership forum. I present
                  the case and take the questions.
                </p>
                <p>
                  A small team does not get to build things and throw them away,
                  so the killing happens before the building. I build the first
                  prototype myself where I can, and a prototype exists to answer
                  three questions: will the business actually adopt this, how
                  much time does it really save, and what should we not build. A
                  warehouse automation flow died that way. So did an attempt to
                  clean incoming data from scattered sources without a person in
                  the loop.
                </p>
                <p>
                  Working demos replaced long PRDs for early decisions; epics and
                  specs still drive the build. A demo built with AI in the time a
                  document would have taken settles arguments a document cannot.
                </p>
                <p>
                  A process that lives in one person’s head leaves when they do,
                  and the ones that get abandoned are the ones nobody else could
                  run. So the settings sit with the teams that use them, and what
                  is running is written down where the business can see it. The
                  test is whether it works when I am not watching it.
                </p>
              </div>
            </details>

            <h3 className="sub-title">What I had to build</h3>
            <FourPrimitives />
            <div className="quad">
              <p>
                <b>Evals.</b> Evals are test cases: assertions that keep refining
                as you learn what breaks. We built a harness to choose the KYC
                extraction model and then had no cheap way to keep it running,
                so it picked a winner and stopped. The gap was re-running it.
                Nothing made that as automatic as a test suite.
              </p>
              <p>
                <b>Cost.</b> The most expensive thing we ran was document
                extraction. The saving came from converting documents to
                markdown with libraries before anything reached the model, so
                the tokens were never spent. A per-request ceiling stops a
                runaway, but it cannot tell you which workload is expensive. The
                cheapest token is the one you don’t send.
              </p>
              <p>
                <b>Escalation.</b> Alerts get dismissed. So the flags sit in the
                architecture instead: they raise on their own and come down only
                on human intervention, so a failure blocks the path until
                someone owns it. No framework offered a durable failure state
                with an owner.
              </p>
              <p>
                <b>Memory.</b> A reviewer’s correction routes back to the agent
                that produced the error and is written into that agent’s memory
                file as a known issue, loaded on the next run. A couple of
                hundred runs in, most of what the agents know came from the
                review team. That is the primitive I most wanted and had to
                build: a way for a human correction to change the next run
                without anyone editing a prompt.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap">
        <Curve index={3} />
      </div>

      <section className="section" id="work">
        <div className="wrap sec-grid">
          <div className="rail">
            <h2 className="section-title">Selected work</h2>
          </div>
          <div className="content">
            <ul className="work-list">
              {WORK.map((w) => (
                <li className="work-item" key={w.name}>
                  <p className="work-text">
                    <b>{w.name}</b>
                    {w.meta ? <span className="work-meta">{w.meta}</span> : null}
                    {w.text}
                  </p>
                  <span className="work-stamps">
                    {w.stamps.map((s) => (
                      <Stamp tone={s.tone} key={s.label}>
                        {s.label}
                      </Stamp>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="wrap">
        <Curve index={2} />
      </div>

      <section className="section essay" id="writing">
        <div className="wrap sec-grid">
          <div className="rail">
            <h2 className="section-title">Writing</h2>
          </div>
          <div className="content">
            <h3>Earned Autonomy</h3>
            <p className="essay-standfirst">
              Most of the judgement in AI product work is deciding what not to
              automate, and when to wait for the technology instead of building
              around it.
            </p>
            <div className="essay-body">
              {/* The opening argument is on the page; the rest is behind an
                  expander. The closing line is never hidden. */}
              {ESSAY.slice(0, 3).map((para, i) => (
                <p className={i === 0 ? 'lede' : undefined} key={para.slice(0, 40)}>
                  {para}
                </p>
              ))}
              <details className="more">
                <summary>Continue reading</summary>
                {ESSAY.slice(3, 12).map((para, i) => (
                  <p
                    className={i === 0 || i === 4 ? 'essay-display' : undefined}
                    key={para.slice(0, 40)}
                  >
                    {para}
                  </p>
                ))}
              </details>
              <p className="essay-display">{ESSAY[12]}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section contact" id="contact">
        <div className="wrap sec-grid">
          <div className="rail">
            <h2 className="section-title">Contact</h2>
          </div>
          <div className="content">
            <ul className="contact-list">
              <li>
                <a href="mailto:vishaldiwan396@gmail.com">vishaldiwan396@gmail.com</a>
              </li>
              <li>
                <a href="https://linkedin.com/in/vishaldiwan396" target="_blank" rel="noreferrer">
                  linkedin.com/in/vishaldiwan396
                </a>
              </li>
              <li>
                <a href={RESUME} target="_blank" rel="noreferrer">
                  Résumé (PDF)
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
      </main>
    </div>
  )
}

export default App
