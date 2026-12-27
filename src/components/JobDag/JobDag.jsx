import './JobDag.css'
import { useNarrow } from '../../useInView.js'
import { nodes as wide, edges, phases, label } from './jobDag.data.js'

const H = 56
// phones: same graph in a 360-unit box, so its text renders at about its own size
const slim = wide.map((n) => ({ ...n, x: { 70: 54, 300: 180, 530: 306 }[n.x] }))

// A workflow run scrubbed by scroll: fan-out, one step fails and retries, fan-in.
export default function JobDag({ t }) {
  const narrow = useNarrow()
  const nodes = narrow ? slim : wide
  const W = narrow ? 106 : 128, pad = narrow ? 9 : 14
  const at = (id) => nodes.find((n) => n.id === id)
  const ph = phases[Math.min(phases.length - 1, Math.floor(t * phases.length))]
  return (
    <figure className="jd" aria-label={`Synthetic workflow run. ${ph.note}`}>
      <svg viewBox={`0 -10 ${narrow ? 360 : 660} 300`} aria-hidden="true">
        {edges.map(([a, b]) => {
          const A = at(a), B = at(b)
          return <line key={a + b} x1={A.x + W / 2} y1={A.y} x2={B.x - W / 2} y2={B.y} className={`jd-edge ${ph.s[a] === 'ok' ? 'is-on' : ''}`} />
        })}
        {nodes.map((n) => {
          const s = ph.s[n.id] ?? 'q'
          return (
            <g key={n.id} className={`jd-node is-${s}`}>
              {s === 'run' && <rect className="jd-ring" x={n.x - W / 2} y={n.y - H / 2} width={W} height={H} rx="10" />}
              <rect x={n.x - W / 2} y={n.y - H / 2} width={W} height={H} rx="10" />
              <text x={n.x - W / 2 + pad} y={n.y - 3} className="jd-name">{n.id}</text>
              <text x={n.x - W / 2 + pad} y={n.y + 15} className="jd-st">{s === 'fail' ? 'failed · 1/5' : label[s] ?? 'queued'}</text>
              <circle cx={n.x + W / 2 - 14} cy={n.y - H / 2 + 14} r="4" className="jd-dot" fill="none" />
            </g>
          )
        })}
      </svg>
      <p className="jd-foot mono">
        <span>{ph.note}</span>
        <span className="jd-legend"><span>Leases</span><span>Heartbeats</span><span>Backoff</span><span>Postgres only</span></span>
      </p>
    </figure>
  )
}
