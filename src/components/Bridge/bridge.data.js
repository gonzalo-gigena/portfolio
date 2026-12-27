// ILLUSTRATION. Topology and states are simulated; no metrics, no live data.
export const bridge = {
  id: 'bridge',
  title: ['Bridge', 'Monitoring'],
  line: 'Observability for blockchain bridge infrastructure: validator health, SLA monitoring and the integrations that raise the alarm.',
  meta: 'Project 02 / 06 · Nexus · Bridge infrastructure · Validator health · SLA monitoring · 2026—now',
  note: 'Illustration · simulated, not live data',
}

// Two hand-placed layouts of the same graph. The phone one is drawn at phone size, so its text stays legible.
const arc = (from, to, f) => Array.from({ length: 7 }, (_, k) => {
  const [x, y] = f(((from + (k * (to - from)) / 6) * Math.PI) / 180)
  return { id: `V${k + 1}`, c: [x, y], weak: k === 2 || k === 4 }
})

export const wide = {
  vb: '0 0 1000 560', hub: [500, 300], lane: 'M175 300 H825', pad: 14, r: 13,
  set: { x: 500, y: 64, textAnchor: 'middle' },
  relayers: { x: 512, y: 338 },
  validators: arc(205, 335, (a) => [500 + 190 * Math.cos(a), 300 + 190 * Math.sin(a)]),
  validatorLabel: ([x, y]) => ({ x, y: y - 22, textAnchor: 'middle' }),
  queue: (i) => ({ x: 470 - i * 12, y: 296 }),
  block: ([x, y], i) => ({ x: x - 14, y: y - 2 + i * 30, width: 28, height: 20 }),
  boxes: [
    { id: 'chainA', c: [100, 300], w: 150, h: 200, flow: true, label: 'Chain A', sub: 'Source' },
    { id: 'chainB', c: [900, 300], w: 150, h: 200, flow: true, label: 'Chain B', sub: 'Destination' },
    { id: 'bridgeA', c: [300, 300], w: 132, h: 62, label: 'Bridge', sub: 'Src contract' },
    { id: 'bridgeB', c: [700, 300], w: 132, h: 62, label: 'Bridge', sub: 'Dst contract' },
    { id: 'sla', c: [410, 470], w: 160, h: 62, label: 'SLA monitor', status: true },
    { id: 'alert', c: [620, 470], w: 160, h: 62, label: 'Alerting', status: true },
  ],
}

const phoneBox = {
  chainA: { c: [180, 29], w: 172, h: 56 }, chainB: { c: [180, 451], w: 172, h: 56 },
  bridgeA: { c: [180, 116], w: 120, h: 50 }, bridgeB: { c: [180, 364], w: 120, h: 50 },
  sla: { c: [308, 196], w: 102, h: 50 }, alert: { c: [308, 290], w: 102, h: 50 },
}
export const tall = {
  vb: '0 0 360 480', hub: [180, 240], lane: 'M180 57 V423', pad: 9, r: 8,
  set: { x: 0, y: 128 },
  relayers: { x: 190, y: 258 },
  validators: arc(-65, 65, (a) => [180 - 135 * Math.cos(a), 240 + 84 * Math.sin(a)]),
  validatorLabel: ([x, y]) => ({ x: x - 14, y: y + 4, textAnchor: 'end' }),
  queue: (i) => ({ x: 176, y: 210 - i * 12 }),
  block: ([x, y], i) => ({ x: x + 30 + i * 17, y: y - 6, width: 13, height: 12 }),
  boxes: wide.boxes.map((b) => ({ ...b, ...phoneBox[b.id] })),
}

export const states = {
  healthy: { label: 'Healthy', sla: 'Within SLA', alert: 'Idle' },
  degraded: { label: 'Degraded', sla: 'At risk', alert: 'Alert sent' },
  recovered: { label: 'Recovered', sla: 'Within SLA', alert: 'Resolved' },
}
