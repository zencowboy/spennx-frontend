import { formatMoney, formatShortDate } from '../utils/money'

export default function TransactionRow({ tx }) {
  const isCredit = Number(tx.amount) >= 0
  const status = tx.status || 'completed'

  const toneClass = isCredit ? 'sp-tx__tone--credit' : 'sp-tx__tone--debit'
  const amountClass = isCredit ? 'sp-tx__amount sp-tx__amount--credit' : 'sp-tx__amount sp-tx__amount--debit'

  return (
    <div className="sp-tx">
      <div className={`sp-tx__tone ${toneClass}`} aria-hidden="true" />

      <div className="sp-tx__body">
        <div className="sp-tx__top">
          <div className="sp-tx__desc">{tx.description}</div>
          <div className={amountClass}>
            {isCredit ? '+' : '-'}
            {formatMoney(Math.abs(tx.amount), tx.currency)}
          </div>
        </div>

        <div className="sp-tx__bottom">
          <div className="sp-tx__date">{formatShortDate(tx.date)}</div>
          <div className={`sp-pill sp-pill--${status}`}>{status === 'completed' ? 'Completed' : status}</div>
        </div>
      </div>
    </div>
  )
}

