export default function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  children,
  ...props
}) {
  return (
    <button
      type={type}
      className={`sp-btn sp-btn--${variant} sp-btn--${size} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

