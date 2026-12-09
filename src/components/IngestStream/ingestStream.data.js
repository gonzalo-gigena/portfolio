// SYNTHETIC. One NDJSON request to POST /v1/logs; validation rules as in the repo's README.
export const lines = [
  { text: '{"service":"checkout","level":"error","message":"payment failed"}', ok: true },
  { text: '{"service":"checkout","message":"order placed"}', ok: true },
  { text: 'not json', err: 'invalid JSON object' },
  { text: '{"service":"api","ts":1764237731,"msg":"GET /orders 200"}', ok: true },
  { text: '{"message":"no service field"}', err: 'service is required' },
  { text: '{"service":"worker","level":"warn","msg":"retry 2/5"}', ok: true },
]
export const BASE = 1280 // messages already in the stream
