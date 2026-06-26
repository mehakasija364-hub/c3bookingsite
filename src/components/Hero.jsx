import React from 'react'

export default function Hero({ onStart }) {
  return (
    <section className="hero">
      <div className="hero-bg-shape hero-bg-1" />
      <div className="hero-bg-shape hero-bg-2" />

      {/* Decorative floating elements */}
      <span className="deco-flower" style={{ top: '15%', left: '8%', animationDelay: '0s', fontSize: '2.5rem' }}>🌸</span>
      <span className="deco-flower" style={{ top: '70%', left: '5%', animationDelay: '1.5s' }}>🌺</span>
      <span className="deco-flower" style={{ top: '20%', right: '7%', animationDelay: '0.8s', fontSize: '1.8rem' }}>🌹</span>
      <span className="deco-flower" style={{ bottom: '20%', right: '10%', animationDelay: '2s' }}>💐</span>

      <div className="hero-content">
        <span className="hero-eyebrow">
          <span>✨</span> Premium Gift Hampers
        </span>

        <h1 className="hero-title">
          Create Your <span>Perfect</span><br />
          Hamper ❤️
        </h1>

        <p className="hero-subtitle">
          Tell us a few details and we'll prepare the perfect<br />
          quotation specially for you — in minutes.
        </p>

        <button className="hero-cta" onClick={onStart}>
          Start Booking
          <span className="hero-cta-arrow">→</span>
        </button>

        <div className="hero-flowers">
          <span className="flower-icon">🎀</span>
          <span className="flower-icon">🌸</span>
          <span className="flower-icon">🎁</span>
          <span className="flower-icon">🌺</span>
          <span className="flower-icon">💝</span>
        </div>
      </div>
    </section>
  )
}
