import React from 'react'

export default function ProgressBar({ visible, current, total, pct }) {
  if (!visible) return null

  return (
    <div className="progress-bar-container">
      <span className="progress-logo">C3 Studio</span>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
      <span className="progress-label">
        {current === 0 ? 'Start' : `${current} / ${total}`}
      </span>
    </div>
  )
}
