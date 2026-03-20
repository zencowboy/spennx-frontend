import { useMemo, useState } from 'react'
import Card from '../components/Card'
import BalanceCard from '../components/BalanceCard'
import TransactionRow from '../components/TransactionRow'
import { currencies } from '../data/mockData'
import { formatMoney } from '../utils/money'

export default function Wallet({ balances, transactions }) {
  const [selected, setSelected] = useState('USD')

  const currencyTransactions = useMemo(() => {
    return [...transactions]
      .filter((t) => t.currency === selected)
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 8)
  }, [transactions, selected])

  const bal = balances?.[selected]

  return (
    <div className="sp-page">
      <div className="sp-page__header">
        <div>
          <h1 className="sp-h1">Wallet</h1>
          <p className="sp-subtitle">Multiple currencies in one place. Mock balances & activity.</p>
        </div>
      </div>

      <div className="sp-wallet">
        <div className="sp-wallet__list" role="list" aria-label="Currencies">
          {currencies.map((c) => {
            const b = balances?.[c.code]
            if (!b) return null
            const active = c.code === selected
            return (
              <button
                key={c.code}
                type="button"
                className={`sp-currency ${active ? 'sp-currency--active' : ''}`}
                onClick={() => setSelected(c.code)}
              >
                <div className="sp-currency__code">{c.code}</div>
                <div className="sp-currency__amt">{formatMoney(b.available, c.code)}</div>
              </button>
            )
          })}
        </div>

        <div className="sp-wallet__detail">
          {bal ? (
            <BalanceCard
              currency={selected}
              total={bal.total}
              available={bal.available}
              changePercent={selected === 'USD' ? 1.24 : selected === 'EUR' ? -0.52 : selected === 'GBP' ? 0.86 : 0.12}
            />
          ) : null}

          <Card className="sp-section sp-section--no-pad">
            <div className="sp-section__title">Recent ({selected})</div>
            <div className="sp-tx-list" role="list">
              {currencyTransactions.map((tx) => (
                <TransactionRow key={tx.id} tx={tx} />
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

