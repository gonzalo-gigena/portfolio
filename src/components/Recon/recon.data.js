// SYNTHETIC. One reconciliation group (provider × business date); rules as in the repo's matcher.
export const rows = [
  { ev: 'pay_7f3a', amt: '120.00', line: '7f3a · 120.00', rule: 'R1', why: 'same ref, same amount' },
  { ev: 'pay_91c0', amt: '48.50', line: '— · 48.50', rule: 'R2', why: 'no ref, unique amount' },
  { ev: 'pay_2b19', amt: '300.00', line: '2b19 · 180.00 + 120.00', rule: 'R3', why: 'split across lines' },
  { ev: 'pay_c4d2', amt: '75.25', line: 'c4d2 · 75.25 · D−1', rule: 'R1', why: 'found on the day before' },
  { ev: 'pay_e801', amt: '62.00', line: null, rule: 'Exception', why: 'no line, never guessed' },
]
