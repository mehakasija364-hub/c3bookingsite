import React, { useState } from 'react'

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']
const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate()
}
function getFirstDay(year, month) {
  return new Date(year, month, 1).getDay()
}
function formatDate(date) {
  if (!date) return ''
  return date.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
}

export default function StepCalendar({ value, onChange, onNext, onBack }) {
  const today = new Date()
  const [viewYear, setViewYear] = useState(today.getFullYear())
  const [viewMonth, setViewMonth] = useState(today.getMonth())
  const [animDir, setAnimDir] = useState('')

  const daysInMonth = getDaysInMonth(viewYear, viewMonth)
  const firstDay = getFirstDay(viewYear, viewMonth)

  const navigate = (dir) => {
    setAnimDir(dir > 0 ? 'calendar-animate-enter' : 'calendar-animate-exit-left')
    setTimeout(() => setAnimDir(''), 350)
    if (dir > 0) {
      if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1) }
      else setViewMonth(m => m + 1)
    } else {
      if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1) }
      else setViewMonth(m => m - 1)
    }
  }

  const handleDayClick = (day) => {
    const selected = new Date(viewYear, viewMonth, day)
    if (selected < new Date(today.getFullYear(), today.getMonth(), today.getDate())) return
    onChange(selected)
  }

  const isToday = (day) => {
    return today.getFullYear() === viewYear && today.getMonth() === viewMonth && today.getDate() === day
  }
  const isSelected = (day) => {
    if (!value) return false
    return value.getFullYear() === viewYear && value.getMonth() === viewMonth && value.getDate() === day
  }
  const isPast = (day) => {
    const d = new Date(viewYear, viewMonth, day)
    const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate())
    return d < todayMidnight
  }

  // Year options: current year to current year + 2
  const years = [today.getFullYear(), today.getFullYear() + 1, today.getFullYear() + 2]

  return (
    <div className="glass-card">
      <p className="step-hint">Step 4 of 7</p>
      <h2 className="step-question">When is your event? 📅</h2>
      <p className="step-hint">Pick the date for your special occasion</p>

      <div className="calendar-wrapper">
        {/* Header */}
        <div className="calendar-header">
          <button className="cal-nav" onClick={() => navigate(-1)} aria-label="Previous month">‹</button>

          <div className="cal-month-year">
            <select
              className="cal-select"
              value={viewMonth}
              onChange={e => setViewMonth(Number(e.target.value))}
              aria-label="Select month"
            >
              {MONTHS.map((m, i) => (
                <option key={m} value={i}>{m}</option>
              ))}
            </select>

            <select
              className="cal-select"
              value={viewYear}
              onChange={e => setViewYear(Number(e.target.value))}
              aria-label="Select year"
            >
              {years.map(y => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>

          <button className="cal-nav" onClick={() => navigate(1)} aria-label="Next month">›</button>
        </div>

        {/* Grid */}
        <div className={`cal-grid ${animDir}`}>
          {DAYS.map(d => (
            <div key={d} className="cal-day-header">{d}</div>
          ))}

          {/* Empty cells */}
          {Array.from({ length: firstDay }).map((_, i) => (
            <div key={`e-${i}`} className="cal-day empty" />
          ))}

          {/* Days */}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1
            const past = isPast(day)
            const sel = isSelected(day)
            const tod = isToday(day)
            return (
              <div
                key={day}
                className={`cal-day ${sel ? 'selected' : ''} ${tod ? 'today' : ''} ${past ? 'disabled' : ''}`}
                onClick={() => !past && handleDayClick(day)}
                role={past ? undefined : 'button'}
                tabIndex={past ? -1 : 0}
                aria-label={`${day} ${MONTHS[viewMonth]} ${viewYear}`}
                onKeyDown={e => e.key === 'Enter' && !past && handleDayClick(day)}
              >
                {day}
              </div>
            )
          })}
        </div>

        {value && (
          <div className="selected-date-display">
            <span>📅</span>
            <span>{formatDate(value)}</span>
          </div>
        )}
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
