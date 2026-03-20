export default function Input({
  label,
  hint,
  error,
  className = '',
  id,
  value,
  onChange,
  placeholder,
  type = 'text',
  required,
  prefix,
  suffix,
  as,
  children,
  ...props
}) {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined)
  const Comp = as || 'input'

  return (
    <div className={`sp-field ${error ? 'sp-field--error' : ''} ${className}`.trim()}>
      {label ? (
        <label className="sp-label" htmlFor={inputId}>
          {label}
        </label>
      ) : null}

      {prefix || suffix ? (
        <div className="sp-field__wrap">
          {prefix ? <span className="sp-field__affix">{prefix}</span> : null}
          {Comp === 'input' ? (
            <input
              id={inputId}
              className="sp-input"
              value={value}
              onChange={onChange}
              placeholder={placeholder}
              type={type}
              required={required}
              {...props}
            />
          ) : (
            <Comp className="sp-input" value={value} onChange={onChange} required={required} {...props}>
              {children}
            </Comp>
          )}
          {suffix ? <span className="sp-field__affix">{suffix}</span> : null}
        </div>
      ) : Comp === 'input' ? (
        <input
          id={inputId}
          className="sp-input"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          type={type}
          required={required}
          {...props}
        />
      ) : (
        <Comp id={inputId} className="sp-input" value={value} onChange={onChange} required={required} {...props}>
          {children}
        </Comp>
      )}

      {error ? <div className="sp-error">{error}</div> : hint ? <div className="sp-hint">{hint}</div> : null}
    </div>
  )
}

