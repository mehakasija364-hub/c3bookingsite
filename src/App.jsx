import React, { useState, useRef } from 'react'
import Hero from './components/Hero'
import ProgressBar from './components/ProgressBar'
import BookingFlow from './components/BookingFlow'
import ThankYou from './components/ThankYou'
import FloatingButtons from './components/FloatingButtons'

const TOTAL_STEPS = 7

export default function App() {
  const [phase, setPhase] = useState('hero') // hero | booking | thankyou
  const [currentStep, setCurrentStep] = useState(0)
  const [submittedData, setSubmittedData] = useState(null)
  const bookingSectionRef = useRef(null)

  const handleStart = () => {
    setPhase('booking')
    setTimeout(() => {
      bookingSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 100)
  }

  const handleSubmit = (data) => {
    setSubmittedData(data)
    setPhase('thankyou')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleBackToHome = () => {
    setPhase('hero')
    setCurrentStep(0)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const progressPct = phase === 'booking' ? Math.round((currentStep / TOTAL_STEPS) * 100) : 0
  const showProgress = phase === 'booking'

  return (
    <>
      <ProgressBar
        visible={showProgress}
        current={currentStep}
        total={TOTAL_STEPS}
        pct={progressPct}
      />

      {phase === 'hero' && (
        <Hero onStart={handleStart} />
      )}

      {phase === 'booking' && (
        <div ref={bookingSectionRef} className="booking-section">
          <div className="booking-container">
            <BookingFlow
              onStepChange={setCurrentStep}
              onSubmit={handleSubmit}
            />
          </div>
        </div>
      )}

      {phase === 'thankyou' && (
        <ThankYou data={submittedData} onBackToHome={handleBackToHome} />
      )}

      <FloatingButtons />
    </>
  )
}
