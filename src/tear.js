import { clamp } from './pixel.js'

export const quad = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)
export const quart = (t) => (t < 0.5 ? 8 * t ** 4 : 1 - Math.pow(-2 * t + 2, 4) / 2)

// Torn edges, after monument.tv: every vertex of a clip polygon runs its own [delay, duration, ease]
// inside a 2-unit timeline, so the edge bends while it travels instead of moving as a straight wipe.
export const vertex = (e, [d, dur, ease]) => ease(clamp((e * 2 - d) / dur))
