export function formatMoney(amount, currency) {
  const value = Number(amount) || 0
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: currency === 'NGN' ? 0 : 2,
  }).format(value)
}

export function formatShortDate(dateLike) {
  const d = dateLike instanceof Date ? dateLike : new Date(dateLike)
  return d.toLocaleDateString(undefined, {
    month: 'short',
    day: '2-digit',
  })
}

export function computeFee(amount, currency) {
  const value = Number(amount) || 0
  if (value <= 0) return 0

  // Mock fee model:
  // - Percentage: 1.2% of the send amount
  // - Fixed base fee with a simple per-currency tweak
  const pct = 0.012
  const isNGN = currency === 'NGN'
  const base = isNGN ? 800 : 1.5
  const min = isNGN ? 2000 : 2

  const fee = base + value * pct
  return Math.max(min, fee)
}

export function clampMoney(value) {
  const n = Number(value)
  if (!Number.isFinite(n)) return 0
  return n < 0 ? 0 : n
}

