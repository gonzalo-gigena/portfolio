// SYNTHETIC. One company's day; hours past midnight of the previous day (25 = 01:00 UTC).
export const entries = [
  { h: 18.4, d: 100, label: 'charge +100.00' },
  { h: 19.5, d: 80, label: 'charge +80.00' },
  { h: 20.5, d: -30, label: 'refund −30.00' },
  { h: 21.6, d: 0, label: 'refund 500.00 · rejected', rejected: true },
  { h: 22.7, d: 45.5, label: 'charge +45.50' },
  { h: 23.7, d: -25, label: 'chargeback −25.00' },
]
export const CUTOFF = 25
