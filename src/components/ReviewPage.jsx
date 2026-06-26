import React from 'react'

const BUDGET_LABELS = {
  'starter': 'Starting from ₹350',
  '350-500': '₹350 – ₹500',
  '500-700': '₹500 – ₹700',
  '700-1000': '₹700 – ₹1000',
  '1000-1500': '₹1000 – ₹1500',
  '1500-2500': '₹1500 – ₹2500',
  '2500+': 'Above ₹2500',
}

const OCCASION_LABELS = {
  birthday: '🎂 Birthday',
  wedding: '💍 Wedding',
  kids: '👶 Kids',
  festival: '🎉 Festival',
  bulk: '🏢 Bulk Orders',
  corporate: '🤝 Corporate',
}

function formatDate(date) {
  if (!date) return '—'
  return date.toLocaleDateString('en-IN', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })
}

export default function ReviewPage({ data, onEdit, onSubmit }) {
  const items = [
    { icon: '💰', label: 'Budget', value: BUDGET_LABELS[data.budget] || data.budget },
    { icon: '📦', label: 'Quantity', value: `${data.quantity} Hamper${data.quantity > 1 ? 's' : ''}` },
    { icon: '📅', label: 'Event Date', value: formatDate(data.eventDate) },
    { icon: '🎉', label: 'Occasion', value: OCCASION_LABELS[data.occasion] || data.occasion },
    { icon: '📍', label: 'Delivery', value: data.location },
    { icon: '👤', label: 'Name', value: data.name },
    { icon: '📞', label: 'Phone', value: data.phone },
    { icon: '📧', label: 'Email', value: data.email },
  ]

  return (
    <div className="glass-card" style={{ paddingTop: '70px' }}>
      <div style={{ textAlign: 'center', marginBottom: '28px' }}>
        <span style={{ fontSize: '2.5rem' }}>🎁</span>
        <h2 className="step-question" style={{ marginTop: '12px', marginBottom: '4px' }}>Review Your Booking</h2>
        <p className="step-hint">Everything look good? Let's send it!</p>
      </div>

      <div className="review-grid">
        {items.map(item => (
          <div className="review-item" key={item.label}>
            <div className="review-label">{item.icon} {item.label}</div>
            <div className="review-value">{item.value || '—'}</div>
          </div>
        ))}
      </div>

      <div
        style={{
          background: 'linear-gradient(135deg, rgba(248,220,232,0.5), rgba(232,137,169,0.1))',
          border: '1px solid var(--pink-border)',
          borderRadius: 'var(--radius-sm)',
          padding: '14px 18px',
          fontSize: '0.85rem',
          color: 'var(--text-mid)',
          marginBottom: '28px',
          textAlign: 'center',
        }}
      >
        ✅ Your details will be sent directly to the C3 Studio team
      </div>

      <div className="review-actions">
        <button className="btn-secondary" onClick={onEdit}>
          ✏️ Edit Details
        </button>
        <button className="btn-primary" onClick={onSubmit}
          style={{ flex: 1 }}
        >
          Submit Booking 🎉
        </button>
      </div>
    </div>
  )
}
