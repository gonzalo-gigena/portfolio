// SYNTHETIC. An order workflow: fan-out, a failed step retried with backoff, fan-in.
export const nodes = [
  { id: 'charge', x: 70, y: 130 },
  { id: 'reserve', x: 300, y: 40 },
  { id: 'email', x: 300, y: 130 },
  { id: 'invoice', x: 300, y: 220 },
  { id: 'ship', x: 530, y: 130 },
]
export const edges = [['charge', 'reserve'], ['charge', 'email'], ['charge', 'invoice'], ['reserve', 'ship'], ['email', 'ship'], ['invoice', 'ship']]

// state of every node at each scroll phase
export const phases = [
  { note: 'Enqueued · run 4812', s: {} },
  { note: 'charge leased by worker-2', s: { charge: 'run' } },
  { note: 'Fan-out: three steps at once', s: { charge: 'ok', reserve: 'run', email: 'run', invoice: 'run' } },
  { note: 'invoice failed · attempt 1/5', s: { charge: 'ok', reserve: 'ok', email: 'ok', invoice: 'fail' } },
  { note: 'Backoff · retry in 4s', s: { charge: 'ok', reserve: 'ok', email: 'ok', invoice: 'wait' } },
  { note: 'invoice attempt 2/5', s: { charge: 'ok', reserve: 'ok', email: 'ok', invoice: 'run' } },
  { note: 'Fan-in: ship waits on all three', s: { charge: 'ok', reserve: 'ok', email: 'ok', invoice: 'ok', ship: 'run' } },
  { note: 'Workflow complete · nothing lost', s: { charge: 'ok', reserve: 'ok', email: 'ok', invoice: 'ok', ship: 'ok' } },
]
export const label = { run: 'running', ok: 'done', fail: 'failed', wait: 'retrying' }
