function amountToCents(amount) {
  if (!Number.isFinite(amount) || amount < 0) {
    throw new RangeError('Price must be a non-negative number.')
  }

  const [wholePart, fractionPart = ''] = String(amount).split('.')

  if (!/^\d+$/.test(wholePart) || !/^\d*$/.test(fractionPart)) {
    throw new RangeError('Price must use a standard decimal format.')
  }

  const cents = Number(fractionPart.padEnd(3, '0').slice(0, 2))
  const roundsUp = Number(fractionPart.padEnd(3, '0')[2]) >= 5
  const amountInCents = Number(wholePart) * 100 + cents + Number(roundsUp)

  if (!Number.isSafeInteger(amountInCents)) {
    throw new RangeError('Price exceeds the supported currency range.')
  }

  return amountInCents
}

function calculateTotalCents(pricePerPerson, travelers) {
  if (!Number.isInteger(travelers) || travelers < 1) {
    throw new RangeError('Traveler count must be a positive whole number.')
  }

  const total = amountToCents(pricePerPerson) * travelers

  if (!Number.isSafeInteger(total)) {
    throw new RangeError('Estimated total exceeds the supported currency range.')
  }

  return total
}

function formatCurrencyCents(amountInCents, currency = 'USD') {
  if (!Number.isSafeInteger(amountInCents) || amountInCents < 0) {
    throw new RangeError('Currency amount must be a non-negative integer.')
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amountInCents / 100)
}

export { amountToCents, calculateTotalCents, formatCurrencyCents }
