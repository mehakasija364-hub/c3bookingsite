import React, { useState, useEffect, useRef } from 'react'

function FloatingField({ label, type, value, onChange, error, inputRef, autoComplete }) {
  return (
    <div className="floating-field">
      <input
        ref={inputRef}
        type={type || 'text'}
        className="floating-input"
        placeholder=" "
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        aria-label={label}
      />
      <label className="floating-label">{label}</label>
      {error && <p className="field-error">⚠ {error}</p>}
    </div>
  )
}

export default function StepContact({ values, onChange, onNext, onBack }) {
  const [errors, setErrors] = useState({})
  const nameRef = useRef(null)

  useEffect(() => {
    setTimeout(() => nameRef.current?.focus(), 200)
  }, [])

  const validate = () => {
    const errs = {}
    if (!values.name.trim()) errs.name = 'Name is required'
    if (!values.email.trim()) {
      errs.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      errs.email = 'Please enter a valid email'
    }
    if (!values.phone.trim()) {
      errs.phone = 'Phone number is required'
    } else if (!/^\d{10}$/.test(values.phone.replace(/\s/g, ''))) {
      errs.phone = 'Enter a valid 10-digit phone number'
    }
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleNext = () => {
    if (validate()) onNext()
  }

  return (
    <div className="glass-card">
      <p className="step-hint">Step 7 of 7</p>
      <h2 className="step-question">Almost Done ❤️</h2>
      <p className="step-hint">Please share your contact details</p>

      <div className="contact-fields">
        <FloatingField
          label="Full Name"
          type="text"
          value={values.name}
          onChange={e => onChange('name', e.target.value)}
          error={errors.name}
          inputRef={nameRef}
          autoComplete="name"
        />
        <FloatingField
          label="Email Address"
          type="email"
          value={values.email}
          onChange={e => onChange('email', e.target.value)}
          error={errors.email}
          autoComplete="email"
        />
        <FloatingField
          label="Phone Number (10 digits)"
          type="tel"
          value={values.phone}
          onChange={e => onChange('phone', e.target.value)}
          error={errors.phone}
          autoComplete="tel"
        />
      </div>

      <div className="btn-row">
        <button className="btn-secondary" onClick={onBack}>← Back</button>
        <button className="btn-primary" onClick={handleNext}>
          Review Booking →
        </button>
      </div>
    </div>
  )
}
