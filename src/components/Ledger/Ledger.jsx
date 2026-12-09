import './Ledger.css'
import { entries, CUTOFF } from './ledger.data.js'

const X = (h) => ((h - 18) / 8) * 1000
const Y = (b) => 260 - (b / 200) * 220

// A company's balance through the day, built only by appending entries; at 01:00 UTC it pays out to zero.
export default function Ledger({ t }) {
  const n = Math.floor(t * (entries.length + 2))
  const shown = entries.slice(0, n)
  const paid = n > entries.length
  let b = 0
  const pts = [[X(18), Y(0)]]
  const marks = shown.map((e) => { pts.push([X(e.h), Y(b)]); b += e.d; pts.push([X(e.h), Y(b)]); return { ...e, b } })
  const owed = b
  pts.push([X(paid ? CUTOFF : shown.at(-1)?.h ?? 18), Y(b)])
  if (paid) pts.push([X(CUTOFF), Y(0)], [X(26), Y(0)])

  return (
    <figure className="lg" aria-label="Synthetic ledger: balance derived from appended entries, paid out at 01:00 UTC">
      <div className="lg-top">
        <p className="lg-bal"><small className="mono">cmp_demo · balance</small>{(paid ? 0 : owed).toFixed(2)}</p>
        <p className="lg-state mono">{paid ? `Dispersión ${owed.toFixed(2)} paid at 01:00 UTC` : `${shown.length} entries · insert-only`}</p>
      </div>
      <svg viewBox="0 0 1000 300" aria-hidden="true">
        {[0, 100, 200].map((v) => <line key={v} x1="0" x2="1000" y1={Y(v)} y2={Y(v)} className="lg-grid" />)}
        <polyline points={pts.map((p) => p.join(',')).join(' ')} className="lg-line" />
        {marks.map((m) => (
          <g key={m.h}>
            {m.rejected ? <rect x={X(m.h) - 5} y={Y(m.b) - 5} width="10" height="10" className="lg-rej" /> : <circle cx={X(m.h)} cy={Y(m.b)} r="3.5" className="lg-dot" />}
            <text x={X(m.h) + 8} y={Y(m.b) + (m.rejected ? 24 : -12)} className="lg-lbl">{m.label}</text>
          </g>
        ))}
        {paid && (
          <g>
            <line x1={X(CUTOFF)} x2={X(CUTOFF)} y1="0" y2="270" className="lg-cut" />
            <text x={X(CUTOFF) + 8} y="14" className="lg-lbl">CUTOFF 01:00 UTC</text>
            <circle cx={X(CUTOFF)} cy={Y(0)} r="5" className="lg-pay" />
          </g>
        )}
        {['18:00', '20:00', '22:00', '00:00', '02:00'].map((l, i) => <text key={l} x={i * 250} y="296" className="lg-axis" textAnchor={i === 4 ? 'end' : i ? 'middle' : 'start'}>{l}</text>)}
      </svg>
      <p className="lg-log mono">{shown.map((e) => <span key={e.h}>INSERT {e.rejected ? 'rejected · saldo_insuficiente' : e.label.split(' ')[0]}</span>)}</p>
    </figure>
  )
}
