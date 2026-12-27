import './Recon.css'
import { rows } from './recon.data.js'

// Payment events on the left, settlement lines on the right; scroll resolves each pair by rule.
export default function Recon({ t }) {
  const n = Math.floor(t * (rows.length + 1))
  const done = rows.slice(0, n)
  const matched = done.filter((r) => r.line).length
  return (
    <figure className="rc" aria-label="Synthetic reconciliation run: four matches, one exception">
      <div className="rc-head mono"><span className="mono code">Kafka · payments.events</span><span>Rule</span><span>Settlement file</span></div>
      {rows.map((r, i) => (
        <div key={r.ev} className={`rc-row ${i < n ? 'is-on' : ''} ${r.line ? '' : 'is-exc'}`}>
          <span className="rc-cell"><span className="mono code">{r.ev}</span><b>{r.amt}</b></span>
          <span className="rc-link"><i /><span className="rc-tag mono">{r.rule}</span></span>
          <span className="rc-cell"><span className="mono code">{r.line ?? 'no settlement line'}</span><span className="rc-why mono">{i < n ? r.why : ''}</span></span>
        </div>
      ))}
      <p className="rc-foot mono">
        <span><i aria-hidden="true" />Matched {matched} / {rows.length}{done.length > matched ? ' · 1 exception' : ''}</span>
        <span className="dim">{n > rows.length ? 'Outbox → ledger adjustments · day-closed' : 'Run in progress'}</span>
      </p>
    </figure>
  )
}
