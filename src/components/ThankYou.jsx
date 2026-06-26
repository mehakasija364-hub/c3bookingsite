import React, { useEffect } from 'react'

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
  const d = date instanceof Date ? date : new Date(date)
  return d.toLocaleDateString('en-IN', { weekday: 'short', year: 'numeric', month: 'long', day: 'numeric' })
}

function launchConfetti() {
  // Simple CSS-based confetti using dynamic elements
  const container = document.getElementById('confetti-container')
  if (!container) return
  const colors = ['#E889A9', '#F8DCE8', '#D4607F', '#FFD700', '#FF69B4', '#FFF']
  for (let i = 0; i < 80; i++) {
    const piece = document.createElement('div')
    piece.style.cssText = `
      position: absolute;
      width: ${Math.random() * 10 + 6}px;
      height: ${Math.random() * 6 + 4}px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
      left: ${Math.random() * 100}%;
      top: -20px;
      opacity: ${Math.random() * 0.8 + 0.2};
      transform: rotate(${Math.random() * 360}deg);
      animation: confettiFall ${Math.random() * 2 + 2}s ${Math.random() * 2}s ease-in forwards;
    `
    container.appendChild(piece)
  }
  // cleanup after animation
  setTimeout(() => { if (container) container.innerHTML = '' }, 5000)
}

export default function ThankYou({ data, onBackToHome }) {
  useEffect(() => {
    // Add confetti keyframe if not present
    if (!document.getElementById('confetti-style')) {
      const style = document.createElement('style')
      style.id = 'confetti-style'
      style.textContent = `
        @keyframes confettiFall {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }
      `
      document.head.appendChild(style)
    }
    setTimeout(launchConfetti, 600)
  }, [])

  const whatsappMsg = encodeURIComponent(
    `Hi Muskan,\n\nI have submitted a booking request on your website.\n\nLooking forward to your quotation.\n\nThank you.`
  )
  const whatsappUrl = `https://wa.me/919319763966?text=${whatsappMsg}`

  const details = [
    { icon: '👤', key: 'Name', val: data?.name },
    { icon: '📞', key: 'Phone', val: data?.phone },
    { icon: '📧', key: 'Email', val: data?.email },
    { icon: '💰', key: 'Budget', val: BUDGET_LABELS[data?.budget] || data?.budget },
    { icon: '📦', key: 'Quantity', val: `${data?.quantity} Hamper${data?.quantity > 1 ? 's' : ''}` },
    { icon: '📅', key: 'Event Date', val: formatDate(data?.eventDate) },
    { icon: '🎉', key: 'Occasion', val: OCCASION_LABELS[data?.occasion] || data?.occasion },
    { icon: '📍', key: 'Delivery', val: data?.location },
  ]

  return (
    <div className="thankyou-page">
      {/* confetti layer */}
      <div
        id="confetti-container"
        style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 100, overflow: 'hidden' }}
      />

      {/* floating flowers */}
      <span className="deco-flower" style={{ top: '10%', left: '5%', fontSize: '2.5rem', opacity: 0.2, animationDelay: '0s' }}>🌸</span>
      <span className="deco-flower" style={{ top: '60%', left: '3%', fontSize: '2rem', opacity: 0.15, animationDelay: '1s' }}>🌺</span>
      <span className="deco-flower" style={{ top: '15%', right: '6%', fontSize: '2.2rem', opacity: 0.2, animationDelay: '0.5s' }}>💐</span>
      <span className="deco-flower" style={{ bottom: '15%', right: '4%', fontSize: '2rem', opacity: 0.15, animationDelay: '1.5s' }}>🌹</span>

      <div className="thankyou-card">
        {/* Animated tick */}
        <div className="success-tick">
          <svg viewBox="0 0 52 52">
            <path d="M14 27 L22 35 L38 19" />
          </svg>
        </div>

        <h1 className="thankyou-title">🎉 Thank You!</h1>

        <p className="thankyou-msg">
          Thank you for choosing <strong>C3 Studio</strong>.<br />
          We have successfully received your booking request.<br />
          Our team will review your requirements and contact you shortly with the best quotation. 💝
        </p>

        {/* Submitted Details */}
        <div className="submitted-details">
          <p className="submitted-title">📋 Your Submitted Details</p>
          {details.map(d => (
            <div className="detail-row" key={d.key}>
              <span className="detail-icon">{d.icon}</span>
              <span className="detail-key">{d.key}:</span>
              <span className="detail-val">{d.val || '—'}</span>
            </div>
          ))}
        </div>

        {/* Confirmation message */}
        <div className="confirm-msg">
          <p>✅ Your request has been successfully submitted to the C3 Studio team.</p>
          <p style={{ marginTop: '6px' }}>📧 <strong>mailc3studio@gmail.com</strong></p>
          <p style={{ marginTop: '6px' }}>We will get back to you as soon as possible!</p>
        </div>

        {/* Action buttons */}
        <div className="thankyou-actions">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
          >
            💬 WhatsApp Us
          </a>
          <a
            href="tel:+919319763966"
            className="btn-call"
          >
            📞 Call Now
          </a>
          <button className="btn-home" onClick={onBackToHome}>
            🏠 Back to Home
          </button>
        </div>
      </div>
    </div>
  )
}
