import { reducedMotion } from './useInView.js'

const UPPER = 'ABCDEFGHJKLNOPQRSTUVXYZ0123456789#$%&'
const LOWER = 'abcdefghijklnopqrstuvxyz0123456789!*+-=/<>?'
// keep each character's case so proportional type stays close to its real width
const noise = (c) => {
  const set = /\p{Ll}/u.test(c) ? LOWER : UPPER
  return set[Math.floor(Math.random() * set.length)]
}
const HOLD = 200 // ms of pure noise
const RESOLVE = 200 // ms to settle, left to right
const TICK = 30

// Noise is painted over the real text via [data-noise]::after, so layout and the accessible text never change.
export default function rescramble(el) {
  if (reducedMotion()) return
  clearInterval(el._scramble)
  const chars = [...el.textContent]
  const start = performance.now()
  const draw = () => {
    const settled = ((performance.now() - start - HOLD) / RESOLVE) * chars.length
    if (settled >= chars.length) {
      clearInterval(el._scramble)
      delete el.dataset.noise
      return
    }
    el.dataset.noise = chars.map((c, i) => (c === ' ' || i < settled ? c : noise(c))).join('')
  }
  draw()
  el._scramble = setInterval(draw, TICK)
}
