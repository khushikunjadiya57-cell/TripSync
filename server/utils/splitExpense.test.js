import test from 'node:test'
import assert from 'node:assert/strict'
import { splitExpense } from './splitExpense.js'

test('splits paise and distributes remainder without losing money', () => {
  const shares = splitExpense(10000, ['a', 'b', 'c'])
  assert.deepEqual(shares.map((item) => item.sharePaise), [3334, 3333, 3333])
  assert.equal(shares.reduce((sum, item) => sum + item.sharePaise, 0), 10000)
})
