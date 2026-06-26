import React, { useRef } from 'react'

export default function StepQuantity({ value, onChange, onNext, onBack }) {
  const holdTimerRef = useRef(null)
  const holdIntervalRef = useRef(null)
  const qty = typeof value === 'number' ? value : 1

  const increment = () => onChange(Math.min(qty + 1, 1000))
  const decrement = () => onChange(Math.max(qty - 1, 1))

  const startHoldInc = () => {
    increment()
    holdTimerRef.current = setTimeout(() => {
      holdIntervalRef.current = setInterval(() => {
        onChange(prev => {
          const n = typeof prev === 'number' ? prev : 1
          return Math.min(n + 1, 1000)
        })
      }, 80)
    }, 400)
  }

  const startHoldDec = () => {
    decrement()
    holdTimerRef.current = setTimeout(() => {
      holdIntervalRef.current = setInterval(() => {
        onChange(prev => {
          const n = typeof prev === 'number' ? prev : 1
          return Math.max(n - 1, 1)
        })
      }, 80)
    }, 400)
  }

  const stopHold = () => {
    clearTimeout(holdTimerRef.current)
    clearInterval(holdIntervalRef.current)
  }

  return (
    <div className="glass-card">
      <p className="step-hint">Step 3 of 7</p>
      <h2 className="step-question">How many hampers do you need? 📦</h2>
      <p className="step-hint">Hold the button to change quickly</p>

      <div className="quantity-selector">
        <button
          className="qty-btn"
          onMouseDown={startHoldDec}
          onMouseUp={stopHold}
          onMouseLeave={stopHold}
          onTouchStart={e => { e.preventDefault(); startHoldDec() }}
          onTouchEnd={stopHold}
          disabled={qty <= 1}
          aria-label="Decrease quantity"
        >−</button>

        <div className="qty-display">
          <span className="qty-number">{qty}</span>
          <span className="qty-label">Hampers</span>
        </div>

        <button
          className="qty-btn"
          onMouseDown={startHoldInc}
          onMouseUp={stopHold}
          onMouseLeave={stopHold}
          onTouchStart={e => { e.preventDefault(); startHoldInc() }}
          onTouchEnd={stopHold}
          disabled={qty >= 1000}
          aria-label="Increase quantity"
        >+</button>
      </div>

      {qty >= 10 && (
        <p style={{ textAlign: 'center', color: 'var(--pink-rose)', fontSize: '0.88rem', marginBottom: '20px' }}>
          🎉 Great! We handle bulk orders with love.
        </p>
      )}

      <div className="btn-row">
        <button className="btn-secondary" onClick={onBack}>← Back</button>
        <button className="btn-primary" onClick={onNext}>Continue →</button>
      </div>
    </div>
  )
}
