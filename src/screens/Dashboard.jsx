import BalanceCard from '../components/BalanceCard'
import TransactionRow from '../components/TransactionRow'
import { fxToUSD } from '../data/mockData'

function computeTotalUSD(balances) {
  return Object.entries(balances).reduce((sum, [code, bal]) => {
    const fx = fxToUSD[code] ?? 0
    return sum + (Number(bal.total) || 0) * fx
  }, 0)
}

export default function Dashboard({ balances, transactions }) {
  const totalUSD = computeTotalUSD(balances)
  const recent = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 6)

  return (
    <div className="sp-page">
      <div className="sp-page__header">
        <div>
          <h1 className="sp-h1">Dashboard</h1>
          <p className="sp-subtitle">Simple balances. Real-time feel. Mock data only.</p>
        </div>
        <div className="sp-summary">
          <div className="sp-summary__label">Total (USD)</div>
          <div className="sp-summary__value">${totalUSD.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
        </div>
      </div>

      <div className="sp-grid sp-grid--balances">
        {Object.entries(balances).map(([code, bal]) => (
          <BalanceCard
            key={code}
            currency={code}
            total={bal.total}
            available={bal.available}
            changePercent={code === 'USD' ? 2.18 : code === 'EUR' ? -0.74 : code === 'GBP' ? 1.35 : 0.22}
          />
        ))}
      </div>

      <div className="sp-section">
        <div className="sp-section__title">Recent transactions</div>
        <div className="sp-tx-list" role="list">
          {recent.map((tx) => (
            <TransactionRow key={tx.id} tx={tx} />
          ))}
        </div>
      </div>
    </div>
  )
}

