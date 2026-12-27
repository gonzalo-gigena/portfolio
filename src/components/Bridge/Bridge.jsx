import { useEffect, useState } from 'react'
import './Bridge.css'
import Scene, { SceneTitle } from '../Scene/Scene.jsx'
import useInView, { useNarrow } from '../../useInView.js'
import { bridge as p, wide, tall, states } from './bridge.data.js'
import { clamp } from '../../pixel.js'

const BOUNDS = [0, 0.2, 1]
const ORDER = ['healthy', 'degraded', 'recovered']

function Topology({ state, vertical }) {
  const [ref, inView] = useInView('0px')
  useEffect(() => { const svg = ref.current; if (svg) inView && state !== 'degraded' ? svg.unpauseAnimations() : svg.pauseAnimations() }, [inView, state])
  const L = vertical ? tall : wide
  const box = (id) => L.boxes.find((b) => b.id === id)
  const sla = box('sla'), alert = box('alert')
  const deg = state === 'degraded'

  return (
    <svg ref={ref} viewBox={L.vb} className={`topo topo--${state} ${vertical ? 'topo--v' : ''}`} role="img" aria-label={`Illustrated bridge topology, state ${states[state].label}: chain A to chain B through bridge contracts, seven validators, SLA monitor and alerting.`}>
      <text {...L.set} className="topo-cap">Validator set</text>
      {L.validators.map((v) => <line key={v.id} {...line(v.c, L.hub)} className={`topo-att ${deg && v.weak ? 'is-weak' : ''}`} />)}
      <path d={L.lane} className="topo-lane" />
      <line {...line(L.hub, edge(sla, L.hub))} className="topo-dash" />
      <line {...line(edge(sla, alert.c), edge(alert, sla.c))} className="topo-dash" />

      {/* packets drawn before the boxes: the opaque boxes hide them, so they only show on the wires */}
      {[0, 1, 2].map((i) => (
        <rect key={i} x="-4" y="-4" width="8" height="8" className="topo-pkt">
          <animateMotion dur="3s" begin={`${-i}s`} repeatCount="indefinite" path={L.lane} />
        </rect>
      ))}
      {L.boxes.map((b) => {
        const [cx, cy] = b.c
        const left = cx - b.w / 2, top = b.flow && !vertical ? cy - b.h / 2 + 32 : cy
        return (
          <g key={b.id} className={`topo-box ${b.status && deg ? 'is-alarm' : ''}`}>
            <rect x={left} y={cy - b.h / 2} width={b.w} height={b.h} rx="10" />
            <text x={left + L.pad} y={top - 4} className="topo-label">{b.label}</text>
            <text x={left + L.pad} y={top + 16} className="topo-sub">{b.status ? states[state][b.id] : b.sub}</text>
            {b.flow && [0, 1, 2].map((i) => <rect key={i} {...L.block(b.c, i)} rx="3" className="topo-block" />)}
          </g>
        )
      })}

      <text {...L.relayers} className="topo-cap">Relayers</text>
      {deg && [0, 1, 2].map((i) => <rect key={i} {...L.queue(i)} width="8" height="8" className="topo-queue" />)}

      {L.validators.map((v) => {
        const [cx, cy] = v.c
        const weak = deg && v.weak
        return (
          <g key={v.id} className={`topo-v ${weak ? 'is-weak' : ''}`}>
            <circle cx={cx} cy={cy} r={L.r} />
            {!weak && <circle cx={cx} cy={cy} r={L.r / 3.25} className="topo-ok" />}
            <text {...L.validatorLabel(v.c)} className="topo-sub">{v.id}</text>
          </g>
        )
      })}
    </svg>
  )
}
// point on box b's edge facing `to`
function edge(b, [tx, ty]) {
  const [cx, cy] = b.c
  const dx = tx - cx, dy = ty - cy
  return Math.abs(dx) / b.w > Math.abs(dy) / b.h ? [cx + Math.sign(dx) * b.w / 2, cy] : [cx, cy + Math.sign(dy) * b.h / 2]
}
const line = ([x1, y1], [x2, y2]) => ({ x1, y1, x2, y2 })

// Project 02: title → topology whose health changes with scroll (healthy → degraded → recovered).
export default function Bridge() {
  const [state, setState] = useState('healthy')
  const vertical = useNarrow()
  const onProgress = (pr) => {
    const local = clamp((pr - BOUNDS[1]) / (1 - BOUNDS[1]))
    setState(local < 0.4 ? 'healthy' : local < 0.7 ? 'degraded' : 'recovered')
  }

  const layers = [
    { name: 'Title', node: <SceneTitle id={p.id} title={p.title} line={p.line} /> },
    {
      name: 'Topology',
      node: (
        <div className="br-diagram">
          <div className="br-head mono">
            <span>Fig. 02 — Bridge topology</span>
            <ol className="br-states" aria-label="Health state">
              {ORDER.map((s) => (
                <li key={s} className={s === state ? 'is-on' : ''} aria-current={s === state ? 'step' : undefined}>
                  {s === state && <i className={s === 'degraded' ? 'is-hollow' : ''} aria-hidden="true" />}
                  {states[s].label}
                </li>
              ))}
            </ol>
          </div>
          <Topology state={state} vertical={vertical} />
        </div>
      ),
    },
  ]

  return <Scene id={p.id} meta={p.meta} note={p.note} layers={layers} bounds={BOUNDS} onProgress={onProgress} length={380} />
}
