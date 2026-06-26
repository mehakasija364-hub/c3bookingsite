import React from 'react'

export default function StepGreeting({ onNext }) {
  return (
    <div className="glass-card">
      <div className="greeting-avatar">👋</div>

      <p className="greeting-name">Hi there!</p>

      <div className="greeting-text">
        <p>
          I'm <strong>Muskan</strong> from <strong>C3 Studio</strong>. 🌸
        </p>
        <br />
        <p>
          Thank you so much for reaching out to us!
        </p>
        <br />
        <p>
          I'd love to know a few details so we can prepare the{' '}
          <strong>perfect hamper</strong> for your special occasion.
          It'll only take a minute! 💝
        </p>
      </div>

      <div style={{ marginTop: '36px' }}>
        <button className="btn-primary" onClick={onNext}>
          Let's Begin ✨
          <span style={{ fontSize: '1rem' }}>→</span>
        </button>
      </div>

      {/* decorative petals */}
      <span className="deco-flower" style={{ bottom: '16px', right: '24px', opacity: 0.15, fontSize: '3rem', position: 'absolute' }}>🌸</span>
    </div>
  )
}
