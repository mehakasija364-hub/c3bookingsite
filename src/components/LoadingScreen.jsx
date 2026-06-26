import React, { useState, useEffect } from 'react'

const MESSAGES = [
  'Submitting your request...',
  'Preparing your hamper details...',
  'Almost there...',
]

export default function LoadingScreen() {
  const [msgIdx, setMsgIdx] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIdx(i => (i + 1) % MESSAGES.length)
    }, 900)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="glass-card loading-screen" style={{ marginTop: '70px' }}>
      <div style={{ position: 'relative' }}>
        <div className="loading-spinner" />
        <span style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: '1.4rem'
        }}>🎁</span>
      </div>

      <p className="loading-text" style={{ animation: 'fadeIn 0.4s ease' }} key={msgIdx}>
        {MESSAGES[msgIdx]}
      </p>
      <p className="loading-sub">Please wait a moment...</p>

      <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
        {[0, 1, 2].map(i => (
          <div key={i} style={{
            width: 8, height: 8,
            borderRadius: '50%',
            background: 'var(--pink-rose)',
            animation: `pulse 1.2s ${i * 0.2}s ease-in-out infinite`
          }} />
        ))}
      </div>
    </div>
  )
}
