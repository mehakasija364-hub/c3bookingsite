import React from 'react'

const OCCASIONS = [
  { id: 'birthday', emoji: '🎂', label: 'Birthday' },
  { id: 'wedding', emoji: '💍', label: 'Wedding' },
  { id: 'kids', emoji: '👶', label: 'Kids' },
  { id: 'festival', emoji: '🎉', label: 'Festival' },
  { id: 'bulk', emoji: '🏢', label: 'Bulk Orders' },
  { id: 'corporate', emoji: '🤝', label: 'Corporate' },
]

export default function StepOccasion({ value, onChange, onNext, onBack }) {
  return (
    <div className="glass-card">
      <p className="step-hint">Step 5 of 7</p>
      <h2 className="step-question">What's the occasion? 🎉</h2>
      <p className="step-hint">Tell us what we're celebrating</p>

      <div className="occasion-grid">
        {OCCASIONS.map(o => (
          <div
            key={o.id}
            className={`occasion-card ${value === o.id ? 'selected' : ''}`}
            onClick={() => onChange(o.id)}
            role="button"
            aria-pressed={value === o.id}
            tabIndex={0}
            onKeyDown={e => e.key === 'Enter' && onChange(o.id)}
          >
            <div className="occasion-selected-ring">✓</div>
            <span className="occasion-emoji">{o.emoji}</span>
            <span className="occasion-label">{o.label}</span>
          </div>
        ))}
      </div>

      <div className="btn-row">
        <button className="btn-secondary" onClick={onBack}>← Back</button>
        <button className="btn-primary" onClick={onNext} disabled={!value}>
          Continue →
        </button>
      </div>
    </div>
  )
}
