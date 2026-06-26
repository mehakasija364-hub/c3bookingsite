import React, { useState, useEffect, useRef } from 'react'
import StepGreeting from './steps/StepGreeting'
import StepBudget from './steps/StepBudget'
import StepQuantity from './steps/StepQuantity'
import StepCalendar from './steps/StepCalendar'
import StepOccasion from './steps/StepOccasion'
import StepLocation from './steps/StepLocation'
import StepContact from './steps/StepContact'
import ReviewPage from './ReviewPage'
import LoadingScreen from './LoadingScreen'
import { submitBooking } from '../utils/submitBooking'

const INITIAL_DATA = {
  budget: '',
  quantity: 1,
  eventDate: null,
  occasion: '',
  location: '',
  name: '',
  email: '',
  phone: '',
}

export default function BookingFlow({ onStepChange, onSubmit }) {
  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState('forward')
  const [data, setData] = useState(INITIAL_DATA)
  const [phase, setPhase] = useState('steps') // steps | review | loading
  const containerRef = useRef(null)
  const TOTAL_STEPS = 7

  useEffect(() => {
    onStepChange(step)
    setTimeout(() => {
      containerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 100)
  }, [step, phase])

  const goNext = () => {
    setDirection('forward')
    if (step < TOTAL_STEPS - 1) {
      setStep(s => s + 1)
    } else {
      setPhase('review')
    }
  }

  const goBack = () => {
    setDirection('backward')
    if (phase === 'review') {
      setPhase('steps')
      return
    }
    if (step > 0) setStep(s => s - 1)
  }

  // Supports both direct value and functional updater (for quantity hold)
  const update = (field, valueOrFn) => {
    setData(prev => ({
      ...prev,
      [field]: typeof valueOrFn === 'function' ? valueOrFn(prev[field]) : valueOrFn,
    }))
  }

  const handleSubmit = async () => {
    setPhase('loading')
    try {
      await submitBooking(data)
    } catch (err) {
      console.error('Submission error:', err)
    }
    setTimeout(() => onSubmit(data), 2500)
  }

  const animClass = direction === 'forward' ? 'slide-in-right' : 'slide-in-left'

  if (phase === 'loading') return <LoadingScreen />
  if (phase === 'review') return (
    <ReviewPage data={data} onEdit={goBack} onSubmit={handleSubmit} />
  )

  return (
    <div ref={containerRef} style={{ paddingTop: '70px' }}>
      <div key={step} className={`step-wrapper ${animClass}`}>
        {step === 0 && <StepGreeting onNext={goNext} />}
        {step === 1 && <StepBudget value={data.budget} onChange={v => update('budget', v)} onNext={goNext} onBack={goBack} />}
        {step === 2 && <StepQuantity value={data.quantity} onChange={v => update('quantity', v)} onNext={goNext} onBack={goBack} />}
        {step === 3 && <StepCalendar value={data.eventDate} onChange={v => update('eventDate', v)} onNext={goNext} onBack={goBack} />}
        {step === 4 && <StepOccasion value={data.occasion} onChange={v => update('occasion', v)} onNext={goNext} onBack={goBack} />}
        {step === 5 && <StepLocation value={data.location} onChange={v => update('location', v)} onNext={goNext} onBack={goBack} />}
        {step === 6 && <StepContact values={{ name: data.name, email: data.email, phone: data.phone }} onChange={update} onNext={goNext} onBack={goBack} />}
      </div>
    </div>
  )
}
