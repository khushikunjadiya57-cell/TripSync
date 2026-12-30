export function splitExpense(amountPaise, participantIds) {
  if (!Number.isInteger(amountPaise) || amountPaise <= 0) throw new Error('Amount must be a positive integer in paise')
  if (!Array.isArray(participantIds) || participantIds.length === 0) throw new Error('At least one participant is required')
  const base = Math.floor(amountPaise / participantIds.length)
  const remainder = amountPaise % participantIds.length
  return participantIds.map((userId, index) => ({ userId, sharePaise: base + (index < remainder ? 1 : 0) }))
}
