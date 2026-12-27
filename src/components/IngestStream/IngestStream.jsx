import './IngestStream.css'
import { lines, BASE } from './ingestStream.data.js'

// One NDJSON request validated line by line; accepted lines land in JetStream. Later phases are drawn as planned.
export default function IngestStream({ t }) {
  const n = Math.floor(t * (lines.length + 1))
  const seen = lines.slice(0, n)
  const ok = seen.filter((l) => l.ok).length
  const done = n > lines.length
  return (
    <figure className="is" aria-label="Synthetic ingest request: four lines accepted into JetStream, two rejected">
      <div className="is-term">
        <p className="is-bar mono code"><span>POST /v1/logs · NDJSON</span><span>Bearer obs_demo…</span></p>
        <ol className="is-lines mono">
          {lines.map((l, i) => (
            <li key={i} className={`${i < n ? 'is-on' : ''} ${l.ok ? 'is-ok' : 'is-err'}`}>
              <span className="dim">{i + 1}</span>
              <code>{l.text}</code>
              <span className="is-v">{l.ok ? 'accepted' : l.err}</span>
            </li>
          ))}
        </ol>
        <p className="is-res mono code">{done ? `202 Accepted · {"accepted":${ok},"rejected_count":${seen.length - ok}}` : 'validating…'}</p>
      </div>
      <div className="is-side">
        <div className="is-box">
          <h4>JetStream · LOGS <span className="mono">{BASE + ok} msgs</span></h4>
          <span className="is-blocks" aria-hidden="true">{Array.from({ length: 36 }, (_, i) => <i key={i} className={i >= 36 - ok ? 'is-new' : ''} />)}</span>
        </div>
        <p className="is-plan mono"><b>ClickHouse</b><span>Planned · phase 2</span></p>
        <p className="is-plan mono"><b>Search & alerts</b><span>Planned</span></p>
      </div>
    </figure>
  )
}
