import { Link, useLocation } from 'react-router-dom'

const items = [
  { to: '/', label: 'Dashboard' },
  { to: '/send', label: 'Send' },
  { to: '/wallet', label: 'Wallet' },
]

export default function BottomNav() {
  const location = useLocation()

  return (
    <nav className="sp-bottom-nav" aria-label="Primary">
      {items.map((item) => {
        const active = location.pathname === item.to || (item.to === '/' && location.pathname === '/')
        return (
          <Link key={item.to} to={item.to} className={`sp-bottom-nav__item ${active ? 'sp-bottom-nav__item--active' : ''}`}>
            <span className="sp-bottom-nav__label">{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}

