import Card from './Card'
import { formatMoney } from '../utils/money'

export default function BalanceCard({
  currency,
  total,
  available,
  changePercent,
}) {
  const hasChange = typeof changePercent === 'number'
  const changeClass = hasChange
    ? changePercent >= 0
      ? 'sp-balance__change sp-balance__change--pos'
      : 'sp-balance__change sp-balance__change--neg'
    : 'sp-balance__change sp-balance__change--neutral'

  return (
    <Card className="sp-balance">
      <div className="sp-balance__top">
        <div className="sp-balance__currency">
          <div className="sp-balance__code">{currency}</div>
          <div className="sp-balance__label">Available</div>
        </div>
        <div className="sp-balance__amount">{formatMoney(available, currency)}</div>
      </div>

      <div className="sp-balance__bottom">
        <div className="sp-balance__meta">
          <span className="sp-balance__meta-key">Total</span>
          <span className="sp-balance__meta-value">{formatMoney(total, currency)}</span>
        </div>

        <div className={changeClass}>
          {hasChange ? (
            <>
              <span className="sp-balance__change-arrow">{changePercent >= 0 ? '▲' : '▼'}</span>
              {Math.abs(changePercent).toFixed(2)}%
            </>
          ) : (
            '—'
          )}
        </div>
      </div>
    </Card>
  )
}

