import { useMemo, useState } from 'react'
import Card from '../components/Card'
import Button from '../components/Button'
import Input from '../components/Input'
import { currencies } from '../data/mockData'
import { clampMoney, computeFee, formatMoney } from '../utils/money'

function makeMockId() {
  return `sp_${Math.random().toString(16).slice(2, 10)}`
}

export default function SendMoney({ balances, onSend }) {
  const [currency, setCurrency] = useState('USD')
  const [amount, setAmount] = useState('50')
  const [recipient, setRecipient] = useState('Alex (SpennX)')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(null)

  const fee = useMemo(() => computeFee(amount, currency), [amount, currency])
  const sendAmount = clampMoney(amount)
  const receives = Math.max(0, sendAmount - fee)

  const available = balances?.[currency]?.available ?? 0

  function submit(e) {
    e.preventDefault()
    setError('')

    const n = Number(amount)
    if (!recipient.trim()) {
      setError('Recipient is required.')
      return
    }
    if (!Number.isFinite(n) || n <= 0) {
      setError('Enter a valid amount.')
      return
    }
    if (n > available) {
      setError('Insufficient available balance.')
      return
    }

    const txId = makeMockId()

    const payload = {
      id: txId,
      date: new Date().toISOString().slice(0, 10),
      currency,
      recipient: recipient.trim(),
      amount: -n,
      status: 'completed',
      fee,
      receives,
    }

    onSend?.(payload)
    setSent(payload)
  }

  return (
    <div className="sp-page">
      <div className="sp-page__header">
        <div>
          <h1 className="sp-h1">Send Money</h1>
          <p className="sp-subtitle">Fast, transparent fees. Mock transfer preview.</p>
        </div>
        <div className="sp-summary sp-summary--small">
          <div className="sp-summary__label">Available ({currency})</div>
          <div className="sp-summary__value">{formatMoney(available, currency)}</div>
        </div>
      </div>

      <div className="sp-grid sp-grid--send">
        <Card className="sp-card--form">
          <form onSubmit={submit} className="sp-form" aria-label="Send money form">
            <div className="sp-form__row">
              <Input
                label="Amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                required
              />
              <Input as="select" label="Currency" value={currency} onChange={(e) => setCurrency(e.target.value)}>
                {currencies.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code}
                  </option>
                ))}
              </Input>
            </div>

            <Input
              label="Recipient"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder="Name or identifier"
              required
            />

            {error ? <div className="sp-form__error">{error}</div> : null}

            <div className="sp-form__actions">
              <Button type="submit" variant="primary" className="sp-form__btn" disabled={sent != null}>
                {sent ? 'Transfer queued' : 'Send Money'}
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setSent(null)
                  setError('')
                }}
                disabled={sent == null}
              >
                Make another
              </Button>
            </div>
          </form>
        </Card>

        <div className="sp-stack">
          <Card className="sp-card--preview">
            <div className="sp-preview">
              <div className="sp-preview__title">Fee preview</div>

              <div className="sp-preview__row">
                <div className="sp-preview__key">Amount</div>
                <div className="sp-preview__val">{formatMoney(sendAmount, currency)}</div>
              </div>
              <div className="sp-preview__row">
                <div className="sp-preview__key">Estimated fee</div>
                <div className="sp-preview__val sp-preview__val--muted">{formatMoney(fee, currency)}</div>
              </div>
              <div className="sp-preview__divider" />
              <div className="sp-preview__row sp-preview__row--total">
                <div className="sp-preview__key">Recipient receives</div>
                <div className="sp-preview__val">{formatMoney(receives, currency)}</div>
              </div>

              <div className="sp-preview__note">
                This is mock data. Real fees and delivery times may vary.
              </div>
            </div>
          </Card>

          {sent ? (
            <Card className="sp-card--confirm">
              <div className="sp-confirm">
                <div className="sp-confirm__title">Transfer queued</div>
                <div className="sp-confirm__sub">
                  To <strong>{sent.recipient}</strong>
                </div>
                <div className="sp-confirm__meta">
                  <div>
                    Tx ID: <span className="sp-code">{sent.id}</span>
                  </div>
                  <div>
                    You sent: <strong>{formatMoney(-sent.amount, currency)}</strong>
                  </div>
                </div>
                <div className="sp-confirm__hint">Dashboard and Wallet won’t actually move money (mock only).</div>
              </div>
            </Card>
          ) : null}
        </div>
      </div>
    </div>
  )
}

