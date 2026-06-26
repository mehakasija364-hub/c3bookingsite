import React, { useEffect, useRef } from 'react'

export default function StepLocation({ value, onChange, onNext, onBack }) {
  const inputRef = useRef(null)

  useEffect(() => {
    setTimeout(() => inputRef.current?.focus(), 200)
  }, [])

  const handleKey = (e) => {
    if (e.key === 'Enter' && value.trim()) onNext()
  }

  return (
    <div className="glass-card">
      <p className="step-hint">Step 6 of 7</p>
      <h2 className="step-question">Where should we deliver? 📍</h2>
      <p className="step-hint">Enter your city or area for delivery</p>

      <div className="input-wrapper">
        <span className="input-icon">📍</span>
        <input
          ref={inputRef}
          type="text"
          className="luxury-input"
          placeholder="Enter delivery location or city"
          value={value}
          onChange={e => onChange(e.target.value)}
          onKeyDown={handleKey}
          aria-label="Delivery location"
        />
      </div>

      <div className="btn-row">
        <button className="btn-secondary" onClick={onBack}>← Back</button>
        <button className="btn-primary" onClick={onNext} disabled={!value.trim()}>
          Continue →
        </button>
      </div>
    </div>
  )
}
