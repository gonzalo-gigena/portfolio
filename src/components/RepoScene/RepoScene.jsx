import { useState } from 'react'
import './RepoScene.css'
import Scene, { SceneTitle } from '../Scene/Scene.jsx'
import Recon from '../Recon/Recon.jsx'
import Ledger from '../Ledger/Ledger.jsx'
import JobDag from '../JobDag/JobDag.jsx'
import IngestStream from '../IngestStream/IngestStream.jsx'
import Arrow from '../Arrow/Arrow.jsx'
import { clamp } from '../../pixel.js'

const BOUNDS = [0, 0.26, 1]
const DIAGRAMS = { Recon, Ledger, JobDag, IngestStream }

// A pinned repo as a two-layer scene: title → its own diagram, scrubbed by scroll (t: 0 → 1).
export default function RepoScene({ p }) {
  const [t, setT] = useState(0)
  const onProgress = (pr) => setT(Math.round(clamp((pr - 0.28) / 0.67) * 100) / 100)
  const Diagram = DIAGRAMS[p.diagram]

  const layers = [
    { name: 'Title', node: <SceneTitle id={p.id} title={p.title} line={p.line} /> },
    {
      name: p.layer,
      node: (
        <div className="rs">
          <p className="rs-fig mono"><span>{p.fig}</span><a href={p.href} target="_blank" rel="noreferrer">View on GitHub <Arrow /></a></p>
          <Diagram t={t} />
          <p className="rs-cap">{p.caption}</p>
        </div>
      ),
    },
  ]

  return <Scene id={p.id} meta={p.meta} note="Synthetic data" layers={layers} bounds={BOUNDS} onProgress={onProgress} length={600} />
}
