import { GrainGradient, LiquidMetal, PaperTexture } from '@paper-design/shaders-react'

/* The WebGL half of the effects. Loaded as its own chunk, after the page
   has painted, so none of this is on the critical path. Every colour here
   is drawn from the paper and ink of index.css — never the status colours,
   which carry meaning elsewhere on the page. */

const fill = { width: '100%', height: '100%' }

// White is "no change" under the multiply blend in effects.css, so the
// texture only ever darkens the ground slightly where the fibres sit.
export function PaperLayer() {
  return (
    <PaperTexture
      style={fill}
      fit="cover"
      scale={1.2}
      speed={0}
      colorBack="#ffffff"
      colorPaper="#ffffff"
      colorShadow="#d8d0bd"
      roughness={0.55}
      roughnessSize={0.45}
      fiber={0.45}
      fiberSize={0.35}
      folds={0}
      wrinkles={0}
      crumples={0}
      drops={0}
      distortion={0}
    />
  )
}

// Slow drift through deeper paper tones behind the masthead. Still
// (speed 0) for reduced motion and on phones.
export function HeroGradient({ still }) {
  return (
    <GrainGradient
      style={fill}
      speed={still ? 0 : 0.22}
      frame={4200}
      colorBack="#ffffff"
      colors={['#ffffff', '#f7f2e7', '#efe7d6', '#fcfaf5']}
      softness={1}
      intensity={0.12}
      noise={0.12}
      shape="blob"
    />
  )
}

// Chrome on the VD mark. Still until hovered; the bar's ground colour sits
// behind it so the canvas edge never shows.
export function MetalMark({ live }) {
  return (
    <LiquidMetal
      style={fill}
      image="./art/vd-mark.svg"
      shape="none"
      fit="contain"
      scale={0.94}
      speed={live ? 0.9 : 0}
      frame={2600}
      colorBack="#f4f1e8"
      colorTint="#ffffff"
      repetition={2}
      softness={0.12}
      distortion={0.07}
      contour={0.4}
      shiftRed={0.3}
      shiftBlue={0.3}
      angle={70}
    />
  )
}
