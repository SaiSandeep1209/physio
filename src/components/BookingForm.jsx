import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion, AnimatePresence } from 'framer-motion'
import Section from './ui/Section.jsx'
import Card from './ui/Card.jsx'
import { EASE } from '../lib/motion.js'

const conditionOptions = [
  'Sports injury',
  'Back & neck',
  'Post-surgical rehab',
  'Neuro',
  'Geriatric',
  'Pediatric',
  'Not sure yet',
]

// Single clinic, single doctor — no second location to list.
const clinic = {
  address: '123 Recovery Lane, Suite 4',
  phone: '+919052893060',
  display: '+91 90528 93060',
}

export default function BookingForm() {
  const [booked, setBooked] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm()

  const onSubmit = async () => {
    // No booking backend wired up yet — see build brief §9 ("does the form
    // email them?"). Simulated delay stands in until that's decided.
    await new Promise((r) => setTimeout(r, 600))
    setBooked(true)
    reset()
  }

  return (
    <Section id="booking" className="bg-bg">
      <div className="container-x grid gap-14 lg:grid-cols-2 lg:items-start">
        <div>
          <p className="eyebrow">Get started</p>
          <h2 className="mt-3 max-w-md text-4xl text-ink sm:text-5xl">
            Book an assessment
          </h2>
          <p className="mt-5 max-w-sm text-muted">
            Tell us a little about what's going on. We'll call you back to confirm
            your first appointment — usually within one business day.
          </p>

          <div className="mt-9">
            <p className="font-medium text-ink">Dr. Sruthi Physiotherapy Clinic</p>
            <p className="mt-1 text-[15px] text-muted">{clinic.address}</p>
            <a href={`tel:${clinic.phone}`} className="mt-1 block text-[15px] font-medium text-primary underline underline-offset-4">
              {clinic.display}
            </a>
          </div>
        </div>

        <Card>
          <AnimatePresence mode="wait">
            {booked ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="flex flex-col items-center py-10 text-center"
                role="status"
              >
                <p className="font-display text-3xl text-primary">Booked</p>
                <p className="mt-2 max-w-xs text-[15px] text-muted">
                  We'll call you shortly to confirm your assessment time.
                </p>
                <button
                  type="button"
                  onClick={() => setBooked(false)}
                  className="mt-6 text-sm font-medium text-ink underline underline-offset-4"
                >
                  Book another
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
                onSubmit={handleSubmit(onSubmit)}
                noValidate
              >
                <Field label="Name" error={errors.name}>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    className="field"
                    aria-invalid={!!errors.name}
                    {...register('name', { required: 'Please enter your name' })}
                  />
                </Field>

                <Field label="Phone" error={errors.phone} className="mt-5">
                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    className="field"
                    aria-invalid={!!errors.phone}
                    {...register('phone', { required: 'Please enter a phone number' })}
                  />
                </Field>

                <Field label="Condition" error={errors.condition} className="mt-5">
                  <select
                    id="condition"
                    defaultValue=""
                    className="field"
                    aria-invalid={!!errors.condition}
                    {...register('condition', { required: 'Please choose a condition' })}
                  >
                    <option value="" disabled>Select one</option>
                    {conditionOptions.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </Field>

                <Field label="Preferred time" error={errors.time} className="mt-5">
                  <input
                    id="time"
                    type="text"
                    placeholder="e.g. Weekday mornings"
                    className="field"
                    aria-invalid={!!errors.time}
                    {...register('time', { required: 'Please share a preferred time' })}
                  />
                </Field>

                <button type="submit" disabled={isSubmitting} className="btn-primary mt-7 w-full disabled:opacity-60">
                  {isSubmitting ? 'Booking…' : 'Book an assessment'}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </Card>
      </div>
    </Section>
  )
}

function Field({ label, error, children, className = '' }) {
  const id = children.props.id
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 text-sm text-[#B3492F]" role="alert">
          {error.message}
        </p>
      )}
    </div>
  )
}
