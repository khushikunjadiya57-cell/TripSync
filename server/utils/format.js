export const toPaise = (amount) => {
  const value = Number(amount)
  if (!Number.isFinite(value) || value <= 0) throw new Error('Amount must be greater than zero')
  return Math.round(value * 100)
}
export const toPublicUser = (user) => ({ id: user._id, name: user.name, email: user.email })
export const referenceId = (reference) => String(reference?._id ?? reference?.id ?? reference)
export const referenceName = (reference, fallback = 'Former member') => reference?.name || fallback

export const serializeTrip = (trip) => {
  const value = trip.toObject()
  const memberList = (trip.members || []).map((member) => ({
    id: referenceId(member),
    name: referenceName(member),
  }))
  return {
    ...value,
    id: String(trip._id),
    budget: trip.budgetPaise / 100,
    members: memberList.length,
    memberList,
  }
}
