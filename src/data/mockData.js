export const fxToUSD = {
  USD: 1,
  EUR: 1.08,
  GBP: 1.27,
  NGN: 0.00061,
}

export const currencies = [
  { code: 'USD', name: 'US Dollar', symbol: '$' },
  { code: 'EUR', name: 'Euro', symbol: '€' },
  { code: 'GBP', name: 'British Pound', symbol: '£' },
  { code: 'NGN', name: 'Nigerian Naira', symbol: '₦' },
]

export const initialBalances = {
  USD: { total: 12840.22, available: 12432.55 },
  EUR: { total: 5342.9, available: 5230.1 },
  GBP: { total: 1901.2, available: 1820.75 },
  NGN: { total: 12350000, available: 12000000 },
}

export const initialTransactions = [
  {
    id: 'tx_10021',
    date: '2026-03-19',
    currency: 'USD',
    description: 'Card top-up',
    amount: 250.0,
    status: 'completed',
  },
  {
    id: 'tx_10020',
    date: '2026-03-19',
    currency: 'EUR',
    description: 'SpennX Exchange',
    amount: -120.35,
    status: 'completed',
  },
  {
    id: 'tx_10019',
    date: '2026-03-18',
    currency: 'USD',
    description: 'Coffee & snacks',
    amount: -8.75,
    status: 'completed',
  },
  {
    id: 'tx_10018',
    date: '2026-03-18',
    currency: 'GBP',
    description: 'Transfer to savings',
    amount: 300.0,
    status: 'completed',
  },
  {
    id: 'tx_10017',
    date: '2026-03-17',
    currency: 'USD',
    description: 'Send money',
    amount: -54.22,
    status: 'completed',
  },
  {
    id: 'tx_10016',
    date: '2026-03-16',
    currency: 'NGN',
    description: 'Merchant payout',
    amount: -650000,
    status: 'completed',
  },
  {
    id: 'tx_10015',
    date: '2026-03-15',
    currency: 'EUR',
    description: 'Payroll credit',
    amount: 890.4,
    status: 'completed',
  },
  {
    id: 'tx_10014',
    date: '2026-03-14',
    currency: 'USD',
    description: 'Utility bill',
    amount: -39.99,
    status: 'completed',
  },
]

