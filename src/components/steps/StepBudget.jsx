import React from 'react'

const BUDGETS = [
  { id: 'starter', label: 'Starting from', price: '₹350', sub: 'Perfect for small occasions' },
  { id: '350-500', label: '₹350 – ₹500', price: null, sub: 'Simple & sweet' },
  { id: '500-700', label: '₹500 – ₹700', price: null, sub: 'Popular choice' },
  { id: '700-1000', label: '₹700 – ₹1000', price: null, sub: 'Premium feels' },
  { id: '1000-1500', label: '₹1000 – ₹1500', price: null, sub: 'Luxury hamper' },
  { id: '1500-2500', label: '₹1500 – ₹2500', price: null, sub: 'Extra special' },
  { id: '2500+', label: 'Above ₹2500', price: null, sub: 'Bespoke & grand' },
]

export default function StepBudget({ value, onChange, onNext, onBack }) {
  const handleSelect = (id) => {
    onChange(id)
  }

  return (
    <div className="glass-card">
      <p className="step-hint">Step 2 of 7</p>
      <h2 className="step-question">What's your budget per hamper? 💰</h2>
      <p className="step-hint">Choose the range that works best for you</p>

      <div className="budget-grid">
        {BUDGETS.map((b) => (
          <div
            key={b.id}
            className={`budget-card ${value === b.id ? 'selected' : ''}`}
            onClick={() => handleSelect(b.id)}
            role="button"
            aria-pressed={value === b.id}
            tabIndex={0}
            onKeyDown={e => e.key === 'Enter' && handleSelect(b.id)}
          >
            <div className="budget-card-check">✓</div>
            <div className="budget-card-price">
              {b.price ? (
                <>
                  <span style={{ fontSize: '0.75rem', display: 'block', marginBottom: '2px', fontWeight: 400 }}>{b.label}</span>
                  <span style={{ fontSize: '1.3rem' }}>{b.price}</span>
                </>
              ) : (
                b.label
              )}
            </div>
            <div style={{
              fontSize: '0.72rem',
              marginTop: '4px',
              opacity: 0.7,
              fontWeight: 300,
              color: value === b.id ? 'rgba(255,255,255,0.85)' : 'var(--text-light)'
            }}>
              {b.sub}
            </div>
          </div>
        ))}
      </div>

      <div className="btn-row">
        <button className="btn-secondary" onClick={onBack}>
          ← Back
        </button>
        <button
          className="btn-primary"
          onClick={onNext}
          disabled={!value}
        >
          Continue →
        </button>
      </div>
    </div>
  )
}
