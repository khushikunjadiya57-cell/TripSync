import { referenceId, referenceName } from './format.js'

export function calculateBalances(members, expenses) {
  const balances = new Map(members.map((member) => {
    const userId = referenceId(member)
    return [userId, { userId, name: referenceName(member), paidPaise: 0, sharePaise: 0 }]
  }))
  expenses.forEach((expense) => {
    const payer = balances.get(referenceId(expense.paidBy))
    if (payer) payer.paidPaise += expense.amountPaise
    expense.participants.forEach((participant) => { const person = balances.get(referenceId(participant.userId)); if (person) person.sharePaise += participant.sharePaise })
  })
  return [...balances.values()].map((balance) => ({ ...balance, netPaise: balance.paidPaise - balance.sharePaise }))
}

export function suggestSettlements(balances) {
  const debtors = balances.filter((item) => item.netPaise < 0).map((item) => ({ ...item, amount: -item.netPaise }))
  const creditors = balances.filter((item) => item.netPaise > 0).map((item) => ({ ...item, amount: item.netPaise }))
  const suggestions = []
  let debtorIndex = 0; let creditorIndex = 0
  while (debtorIndex < debtors.length && creditorIndex < creditors.length) {
    const amount = Math.min(debtors[debtorIndex].amount, creditors[creditorIndex].amount)
    suggestions.push({
      from: debtors[debtorIndex].userId,
      fromName: debtors[debtorIndex].name,
      to: creditors[creditorIndex].userId,
      toName: creditors[creditorIndex].name,
      amountPaise: amount,
    })
    debtors[debtorIndex].amount -= amount; creditors[creditorIndex].amount -= amount
    if (debtors[debtorIndex].amount === 0) debtorIndex += 1
    if (creditors[creditorIndex].amount === 0) creditorIndex += 1
  }
  return suggestions
}
