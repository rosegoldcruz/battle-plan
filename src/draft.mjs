export const storageKey = 'snrg.partner-plan.v1'
export function readDraft(storage) {
  const raw = storage.getItem(storageKey)
  if (!raw) return {}
  let data
  try {
    data = JSON.parse(raw)
  } catch {
    return {}
  }
  if (
    !data ||
    data.version !== 1 ||
    typeof data.fields !== 'object' ||
    !data.fields ||
    Array.isArray(data.fields)
  )
    return {}
  return Object.fromEntries(
    Object.entries(data.fields).filter(([, v]) => typeof v === 'string'),
  )
}
export function budgetCents(value) {
  if (!value || !value.trim()) return null
  if (!/^\d{1,9}(?:\.\d{1,2})?$/.test(value)) return NaN
  const [whole, fraction = ''] = value.split('.')
  return Number(whole) * 100 + Number(fraction.padEnd(2, '0'))
}
export function scenarioTotal(values) {
  const cents = values.map(budgetCents).filter((value) => value !== null)
  return cents.length ? cents.reduce((total, value) => total + value, 0) : null
}
export function formatTotal(cents) {
  if (cents === null) return 'Unpriced'
  if (!Number.isFinite(cents)) return 'Check amounts'
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: cents % 100 ? 2 : 0,
  }).format(cents / 100)
}
