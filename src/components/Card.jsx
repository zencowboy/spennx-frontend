export default function Card({ className = '', ...props }) {
  return <div className={`sp-card ${className}`.trim()} {...props} />
}

