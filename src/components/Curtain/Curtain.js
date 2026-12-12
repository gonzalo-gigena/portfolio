import './Curtain.css'
import { MONOGRAM, pathOf } from '../../pixel.js'
import { quad, quart, vertex } from '../../tear.js'

// Jump-cut overlay, after monument.tv's page transition: a black sheet and a signal-green sheet with the
// monogram sweep in from the left on a ragged edge (top leads), the page jumps underneath, then both
// sweep off to the right. Polygons are sampled into linear WAAPI keyframes (per-vertex easing).
const COVER = [[0, 2, quart], [0.2, 1.8, quart], [0.4, 1.6, quad], [0.6, 1.4, quad]] // right edge: top → bottom
const covering = (e) => {
  const [t, a, b, bot] = COVER.map((v) => (100 * vertex(e, v)).toFixed(2))
  return `polygon(0 0, 0 100%, ${bot}% 100%, ${b}% 66%, ${a}% 33%, ${t}% 0)`
}
const leaving = (e) => {
  const k = quart(e) // left edge: top from -20%, bottom from 0, both out past the right side
  return `polygon(${(-20 + 120 * k).toFixed(2)}% 0, ${(105 * k).toFixed(2)}% 100%, 100% 100%, 100% 66%, 100% 33%, 100% 0)`
}
const play = (el, poly, duration, delay) =>
  el.animate(Array.from({ length: 49 }, (_, i) => ({ clipPath: poly(i / 48) })), { duration, delay, fill: 'both' }).finished

let busy = false
export default async function curtain(swap) {
  if (busy) return
  busy = true
  const root = document.createElement('div')
  root.className = 'curtain'
  root.setAttribute('aria-hidden', 'true')
  root.innerHTML = `<div class="curtain-bg"></div><div class="curtain-fg"><svg class="curtain-logo" viewBox="0 0 10 7"><path d="${pathOf(MONOGRAM)}"/></svg></div>`
  document.body.append(root)
  const [bg, fg] = root.children, logo = fg.firstElementChild

  logo.animate([{ translate: '-6rem 0' }, { translate: '0 0' }], { duration: 750, delay: 160, easing: 'ease-out', fill: 'both' })
  await Promise.all([play(bg, covering, 850, 0), play(fg, covering, 850, 50)])
  swap()
  await new Promise(requestAnimationFrame) // paint the page at its new place before uncovering
  logo.animate([{ translate: '0 0' }, { translate: '15rem 0' }], { duration: 1250, delay: 100, easing: 'ease-in', fill: 'both' })
  await Promise.all([play(fg, leaving, 1350, 0), play(bg, leaving, 1350, 50)])
  root.remove()
  busy = false
}
