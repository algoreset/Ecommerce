export function formatMoney(amount: number, currency: string = 'USD') {
  return amount.toLocaleString('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  })
}

