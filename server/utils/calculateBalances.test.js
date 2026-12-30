import test from 'node:test'
import assert from 'node:assert/strict'
import { calculateBalances, suggestSettlements } from './calculateBalances.js'

test('calculates zero-sum balances and greedy settlements', () => {
  const members = [{ id: 'rahul', name: 'Rahul Sharma' }, { id: 'priya', name: 'Priya Shah' }, { id: 'aman', name: 'Aman Verma' }]
  const expenses = [
    { amountPaise: 300000, paidBy: 'rahul', participants: [{ userId: 'rahul', sharePaise: 100000 }, { userId: 'priya', sharePaise: 100000 }, { userId: 'aman', sharePaise: 100000 }] },
    { amountPaise: 150000, paidBy: 'priya', participants: [{ userId: 'rahul', sharePaise: 50000 }, { userId: 'priya', sharePaise: 50000 }, { userId: 'aman', sharePaise: 50000 }] },
  ]
  const balances = calculateBalances(members, expenses)
  assert.equal(balances.reduce((sum, item) => sum + item.netPaise, 0), 0)
  assert.deepEqual(suggestSettlements(balances), [{ from: 'aman', fromName: 'Aman Verma', to: 'rahul', toName: 'Rahul Sharma', amountPaise: 150000 }])
  assert.equal(balances.find((item) => item.userId === 'rahul').name, 'Rahul Sharma')
})

test('keeps a readable fallback for an unresolved member reference', () => {
  const balances = calculateBalances([{ id: 'former-id' }], [])
  assert.equal(balances[0].name, 'Former member')
})
