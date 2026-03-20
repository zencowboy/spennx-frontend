import { useMemo, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import BottomNav from './components/BottomNav'
import Dashboard from './screens/Dashboard'
import SendMoney from './screens/SendMoney'
import Wallet from './screens/Wallet'
import { initialBalances, initialTransactions, fxToUSD } from './data/mockData'
import { computeFee } from './utils/money'
import './styles/spennx.css'

export default function App() {
  const [balances, setBalances] = useState(initialBalances)
  const [transactions, setTransactions] = useState(initialTransactions)

  const totalUSD = useMemo(() => {
    return Object.entries(balances).reduce((sum, [code, bal]) => {
      const fx = fxToUSD[code] ?? 0
      return sum + (Number(bal.total) || 0) * fx
    }, 0)
  }, [balances])

  function handleSend(payload) {
    // Mock-only: decrement balances in the sending currency (amount + fee),
    // and add a debit transaction to the feed.
    const amountToSend = Math.abs(Number(payload.amount) || 0)
    const fee = Number(payload.fee) || computeFee(amountToSend, payload.currency)
    const totalDebit = amountToSend + fee

    setBalances((prev) => {
      const cur = prev[payload.currency]
      if (!cur) return prev
      return {
        ...prev,
        [payload.currency]: {
          ...cur,
          total: Number(cur.total) - totalDebit,
          available: Number(cur.available) - totalDebit,
        },
      }
    })

    setTransactions((prev) => {
      const next = [
        {
          id: payload.id,
          date: payload.date,
          currency: payload.currency,
          description: `Send money to ${payload.recipient}`,
          amount: payload.amount,
          status: payload.status,
        },
        ...prev,
      ]
      return next
    })
  }

  const routerBasename = (() => {
    const baseUrl = import.meta.env.BASE_URL || '/'
    // react-router expects basename without a trailing slash (except when it is exactly '/')
    return baseUrl !== '/' ? baseUrl.replace(/\/$/, '') : '/'
  })()

  return (
    <BrowserRouter basename={routerBasename}>
      <div className="sp-app">
        <header className="sp-header">
          <div className="sp-brand" aria-label="SpennX">
            <div className="sp-brand__mark" aria-hidden="true" />
            <div className="sp-brand__name">SpennX</div>
          </div>

          <div className="sp-header__right">
            <div className="sp-header__pill">
              <span className="sp-header__pill-label">Total</span>
              <span className="sp-header__pill-value">
                ${totalUSD.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </span>
            </div>
          </div>
        </header>

        <main className="sp-main">
          <Routes>
            <Route path="/" element={<Dashboard balances={balances} transactions={transactions} />} />
            <Route path="/send" element={<SendMoney balances={balances} onSend={handleSend} />} />
            <Route path="/wallet" element={<Wallet balances={balances} transactions={transactions} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <BottomNav />
      </div>
    </BrowserRouter>
  )
}
