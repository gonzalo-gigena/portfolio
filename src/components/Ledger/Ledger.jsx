import { useLayoutEffect, useRef, useState } from 'react'
import './Ledger.css'
import { entries, CUTOFF } from './ledger.data.js'

const Y = (b) => 260 - (b / 200) * 220

// A company's balance through the day, built only by appending entries; at 01:00 UTC it pays out to zero.
export default function Ledger({ t }) {
  // drawn in real pixels (1 unit = 1px), so labels keep their size at every width
  const svg = useRef(null)
  const [w, setW] = useState(1000)
  useLayoutEffect(() => {
    const ro = new ResizeObserver(() => setW(svg.current?.clientWidth || 1000))
    ro.observe(svg.current)
    return () => ro.disconnect()
  }, [])
  const tight = w < 800
  const X = (h) => ((h - 18) / 8) * w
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
        <p className="lg-bal"><small className="mono code">cmp_demo · balance</small>{(paid ? 0 : owed).toFixed(2)}</p>
        <p className="lg-state mono">{paid ? `Payout ${owed.toFixed(2)} · 01:00 UTC` : `${shown.length} entries · insert-only`}</p>
      </div>
      <svg ref={svg} viewBox={`0 0 ${w} 300`} aria-hidden="true">
        {[0, 100, 200].map((v) => <line key={v} x1="0" x2={w} y1={Y(v)} y2={Y(v)} className="lg-grid" />)}
        <polyline points={pts.map((p) => p.join(',')).join(' ')} className="lg-line" />
        {marks.map((m) => (
          <g key={m.h}>
            {m.rejected ? <rect x={X(m.h) - 5} y={Y(m.b) - 5} width="10" height="10" className="lg-rej" /> : <circle cx={X(m.h)} cy={Y(m.b)} r="3.5" className="lg-dot" />}
            <text x={X(m.h) + 8} y={Y(m.b) + (m.rejected || (tight && m.d < 0) ? 24 : -12)} className="lg-lbl">{tight ? (m.rejected ? 'rejected' : m.label.split(' ')[1].replace('.00', '')) : m.label}</text>
          </g>
        ))}
        {paid && (
          <g>
            <line x1={X(CUTOFF)} x2={X(CUTOFF)} y1="0" y2="270" className="lg-cut" />
            <text x={X(CUTOFF) - 8} y="14" textAnchor="end" className="lg-lbl">CUTOFF 01:00 UTC</text>
            <circle cx={X(CUTOFF)} cy={Y(0)} r="5" className="lg-pay" />
          </g>
        )}
        {['18:00', '20:00', '22:00', '00:00', '02:00'].map((l, i) => <text key={l} x={(i * w) / 4} y="296" className="lg-axis" textAnchor={i === 4 ? 'end' : i ? 'middle' : 'start'}>{l}</text>)}
      </svg>
      <p className="lg-log mono code">{shown.map((e) => <span key={e.h}>INSERT {e.rejected ? 'rejected · insufficient_balance' : e.label.split(' ')[0]}</span>)}</p>
    </figure>
  )
}
