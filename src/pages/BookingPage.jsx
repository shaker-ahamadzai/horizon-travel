import { zodResolver } from '@hookform/resolvers/zod'
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  Users,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { packages } from '../data/packages.js'
import Button from '../components/ui/Button.jsx'
import Container from '../components/ui/Container.jsx'
import ImageTreatment from '../components/ui/ImageTreatment.jsx'
import PageMetadata from '../components/ui/PageMetadata.jsx'
import formatCurrency from '../utils/formatCurrency.js'
import {
  calculateTotalCents,
  formatCurrencyCents,
} from '../utils/bookingPricing.js'
import {
  bookingSchema,
  getMinimumTravelDateString,
} from '../utils/bookingSchema.js'
import { saveDemoBooking } from '../utils/demoBookings.js'

const fieldClassName =
  'min-h-12 w-full border border-line bg-white/70 px-4 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-forest focus:bg-white aria-[invalid=true]:border-red-700'
const labelClassName =
  'mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em] text-muted'

function FieldError({ id, message }) {
  if (!message) {
    return null
  }

  return (
    <p id={id} role="alert" className="mt-2 text-xs leading-5 text-red-800">
      {message}
    </p>
  )
}

function formatTravelDate(dateValue) {
  if (!dateValue) {
    return 'Choose a travel date'
  }

  const [year, month, day] = dateValue.split('-').map(Number)

  return new Date(year, month - 1, day).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function BookingPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()
  const requestedPackageSlug = searchParams.get('package') || ''
  const requestedPackage = packages.find(
    (travelPackage) => travelPackage.slug === requestedPackageSlug,
  )
  const submissionLock = useRef(false)
  const bookingSaved = useRef(false)
  const [submissionError, setSubmissionError] = useState('')

  const {
    register,
    handleSubmit,
    control,
    getValues,
    setValue,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      packageSlug: requestedPackage?.slug || '',
      travelDate: '',
      travelers: requestedPackage?.groupSize.min || 0,
      fullName: '',
      email: '',
      phone: '',
      specialRequests: '',
    },
  })

  const packageSlug = useWatch({ control, name: 'packageSlug' })
  const travelers = useWatch({ control, name: 'travelers' })
  const travelDate = useWatch({ control, name: 'travelDate' })
  const selectedPackage = packages.find(
    (travelPackage) => travelPackage.slug === packageSlug,
  )
  const travelerCount = Number(travelers)

  useEffect(() => {
    const currentSlug = searchParams.get('package') || ''

    if (packageSlug === currentSlug) {
      return
    }

    const currentPackageExists = packages.some(
      (travelPackage) => travelPackage.slug === currentSlug,
    )

    if (!packageSlug && !currentPackageExists) {
      return
    }

    const nextSearchParams = new URLSearchParams(searchParams)

    if (packageSlug) {
      nextSearchParams.set('package', packageSlug)
    } else {
      nextSearchParams.delete('package')
    }

    setSearchParams(nextSearchParams, { replace: true })
  }, [packageSlug, searchParams, setSearchParams])

  useEffect(() => {
    if (!selectedPackage) {
      return
    }

    const currentCount = Number(getValues('travelers'))
    const adjustedCount = Math.min(
      Math.max(currentCount, selectedPackage.groupSize.min),
      selectedPackage.groupSize.max,
    )

    if (adjustedCount !== currentCount) {
      setValue('travelers', adjustedCount, {
        shouldValidate: true,
        shouldDirty: true,
      })
    }

    trigger('travelers')
  }, [getValues, selectedPackage, setValue, trigger])

  const totalPriceCents =
    selectedPackage && Number.isInteger(travelerCount) && travelerCount > 0
      ? calculateTotalCents(selectedPackage.pricePerPerson, travelerCount)
      : null

  async function onValidSubmit(formValues) {
    setSubmissionError('')

    try {
      const travelPackage = packages.find(
        (item) => item.slug === formValues.packageSlug,
      )

      if (!travelPackage) {
        setSubmissionError(
          'Please choose an available travel package before continuing.',
        )
        return
      }

      const booking = saveDemoBooking({
        travelPackage,
        travelDate: formValues.travelDate,
        travelers: formValues.travelers,
        customer: {
          fullName: formValues.fullName,
          email: formValues.email,
          phone: formValues.phone,
          specialRequests: formValues.specialRequests,
        },
      })

      bookingSaved.current = true
      navigate(
        `/booking/confirmation/${encodeURIComponent(booking.reference)}`,
      )
    } catch (error) {
      setSubmissionError(
        error instanceof Error
          ? error.message
          : 'The demo booking could not be saved. Please try again.',
      )
    }
  }

  async function handleFormSubmit(event) {
    if (submissionLock.current) {
      event.preventDefault()
      return
    }

    submissionLock.current = true
    bookingSaved.current = false

    try {
      await handleSubmit(onValidSubmit)(event)
    } finally {
      if (!bookingSaved.current) {
        submissionLock.current = false
      }
    }
  }

  const travelerOptions = selectedPackage
    ? Array.from(
        {
          length:
            selectedPackage.groupSize.max -
            selectedPackage.groupSize.min +
            1,
        },
        (_, index) => selectedPackage.groupSize.min + index,
      )
    : []

  return (
    <>
      <PageMetadata
        title="Plan your trip | Horizon Travel"
        description="Share your travel plans and save a demo journey request. Horizon Travel bookings on this site are for demonstration only."
      />
      <Container className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1180px]">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-2xl">
            <Link
              to={selectedPackage ? `/packages/${selectedPackage.slug}` : '/packages'}
              className="mb-6 inline-flex items-center gap-2 text-xs text-muted transition hover:text-forest"
            >
              <ArrowLeft aria-hidden="true" size={15} />
              {selectedPackage ? 'Back to this journey' : 'Explore journeys'}
            </Link>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
              Your next horizon
            </p>
            <h1 className="font-display text-5xl font-medium leading-[1.03] tracking-tight text-forest sm:text-6xl">
              Let’s make a plan.
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted sm:text-base sm:leading-8">
              Tell us a little about the journey you have in mind. This demo
              saves your request in this browser only; it does not reserve
              travel or take payment.
            </p>
          </div>
          <Link
            to="/booking/history"
            className="inline-flex items-center gap-2 border-b border-forest/25 pb-1 text-xs font-semibold uppercase tracking-[0.12em] text-forest transition hover:border-forest"
          >
            My demo bookings
            <ArrowRight aria-hidden="true" size={15} />
          </Link>
        </div>

        {requestedPackageSlug && !requestedPackage && (
          <p
            role="status"
            className="mt-7 border-l-2 border-gold bg-white/55 px-4 py-3 text-sm leading-6 text-muted"
          >
            That package is no longer available. Choose another journey below
            to continue.
          </p>
        )}

        <div className="mt-9 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-10">
          <form
            noValidate
            onSubmit={handleFormSubmit}
            className="border border-line bg-white/55 p-5 sm:p-8"
          >
            <div className="mb-7 border-b border-line pb-5">
              <h2 className="font-display text-3xl text-forest">
                Tell us about your trip
              </h2>
              <p className="mt-2 text-xs leading-5 text-muted">
                Fields marked with an asterisk are required.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="booking-package" className={labelClassName}>
                  Travel package <span aria-hidden="true">*</span>
                </label>
                <select
                  id="booking-package"
                  aria-invalid={Boolean(errors.packageSlug)}
                  aria-describedby={
                    errors.packageSlug ? 'booking-package-error' : undefined
                  }
                  {...register('packageSlug')}
                  className={fieldClassName}
                >
                  <option value="">Choose a journey</option>
                  {packages.map((travelPackage) => (
                    <option
                      key={travelPackage.slug}
                      value={travelPackage.slug}
                    >
                      {travelPackage.name} — {travelPackage.destination.name},{' '}
                      {travelPackage.destination.country}
                    </option>
                  ))}
                </select>
                <FieldError
                  id="booking-package-error"
                  message={errors.packageSlug?.message}
                />
              </div>

              <div>
                <label htmlFor="booking-date" className={labelClassName}>
                  Preferred travel date <span aria-hidden="true">*</span>
                </label>
                <div className="relative">
                  <CalendarDays
                    aria-hidden="true"
                    size={17}
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gold"
                  />
                  <input
                    id="booking-date"
                    type="date"
                    min={getMinimumTravelDateString()}
                    aria-invalid={Boolean(errors.travelDate)}
                    aria-describedby={
                      errors.travelDate ? 'booking-date-error' : undefined
                    }
                    {...register('travelDate')}
                    className={`${fieldClassName} pr-11`}
                  />
                </div>
                <FieldError
                  id="booking-date-error"
                  message={errors.travelDate?.message}
                />
              </div>

              <div>
                <label htmlFor="booking-travelers" className={labelClassName}>
                  Number of travelers <span aria-hidden="true">*</span>
                </label>
                <select
                  id="booking-travelers"
                  aria-invalid={Boolean(errors.travelers)}
                  aria-describedby={
                    errors.travelers ? 'booking-travelers-error' : undefined
                  }
                  {...register('travelers', { valueAsNumber: true })}
                  className={fieldClassName}
                >
                  {!selectedPackage ? (
                    <option value="0">Choose a package first</option>
                  ) : (
                    travelerOptions.map((count) => (
                      <option key={count} value={count}>
                        {count} {count === 1 ? 'traveler' : 'travelers'}
                      </option>
                    ))
                  )}
                </select>
                {selectedPackage && (
                  <p className="mt-2 text-[10px] leading-5 text-muted">
                    This journey welcomes {selectedPackage.groupSize.min}–
                    {selectedPackage.groupSize.max} travelers.
                  </p>
                )}
                <FieldError
                  id="booking-travelers-error"
                  message={errors.travelers?.message}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="booking-name" className={labelClassName}>
                  Full name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="booking-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={
                    errors.fullName ? 'booking-name-error' : undefined
                  }
                  {...register('fullName')}
                  className={fieldClassName}
                />
                <FieldError
                  id="booking-name-error"
                  message={errors.fullName?.message}
                />
              </div>

              <div>
                <label htmlFor="booking-email" className={labelClassName}>
                  Email address <span aria-hidden="true">*</span>
                </label>
                <input
                  id="booking-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? 'booking-email-error' : undefined
                  }
                  {...register('email')}
                  className={fieldClassName}
                />
                <FieldError
                  id="booking-email-error"
                  message={errors.email?.message}
                />
              </div>

              <div>
                <label htmlFor="booking-phone" className={labelClassName}>
                  Phone number <span aria-hidden="true">*</span>
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+1 555 010 0140"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={
                    errors.phone ? 'booking-phone-error' : undefined
                  }
                  {...register('phone')}
                  className={fieldClassName}
                />
                <FieldError
                  id="booking-phone-error"
                  message={errors.phone?.message}
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="booking-requests"
                  className={labelClassName}
                >
                  Special requests{' '}
                  <span className="font-normal normal-case tracking-normal">
                    (optional)
                  </span>
                </label>
                <textarea
                  id="booking-requests"
                  rows="4"
                  maxLength="1000"
                  placeholder="Share anything that would help us understand your plans."
                  aria-invalid={Boolean(errors.specialRequests)}
                  aria-describedby={
                    errors.specialRequests
                      ? 'booking-requests-error'
                      : 'booking-requests-hint'
                  }
                  {...register('specialRequests')}
                  className="w-full resize-y border border-line bg-white/70 px-4 py-3 text-sm leading-6 text-ink outline-none transition placeholder:text-muted/70 focus:border-forest focus:bg-white aria-[invalid=true]:border-red-700"
                />
                {errors.specialRequests ? (
                  <FieldError
                    id="booking-requests-error"
                    message={errors.specialRequests.message}
                  />
                ) : (
                  <p
                    id="booking-requests-hint"
                    className="mt-2 text-[10px] leading-5 text-muted"
                  >
                    Please do not include sensitive payment or identity
                    information.
                  </p>
                )}
              </div>
            </div>

            {submissionError && (
              <p
                role="alert"
                className="mt-6 border-l-2 border-red-700 bg-red-50 px-4 py-3 text-sm leading-6 text-red-900"
              >
                {submissionError}
              </p>
            )}

            <Button
              type="submit"
              disabled={isSubmitting}
              className="mt-7 w-full sm:w-auto"
            >
              {isSubmitting ? 'Saving demo request…' : 'Save demo booking request'}
              {isSubmitting ? (
                <Check aria-hidden="true" size={16} />
              ) : (
                <ArrowRight aria-hidden="true" size={16} />
              )}
            </Button>
            <p className="mt-3 text-[10px] leading-5 text-muted">
              This request is for demonstration only. No real travel
              reservation or payment will be made.
            </p>
          </form>

          <aside className="border border-line bg-[#EFEEE8] p-5 sm:p-6 lg:sticky lg:top-28">
            <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-gold-ink">
              Live estimate
            </p>
            <h2 className="mt-2 font-display text-3xl text-forest">
              Your trip at a glance
            </h2>

            {selectedPackage ? (
              <>
                <div className="relative mt-5 aspect-[1.6] overflow-hidden bg-forest">
                  <ImageTreatment
                    src={selectedPackage.mainImage.src}
                    alt={selectedPackage.mainImage.alt}
                    className="absolute inset-0 h-full w-full"
                  />
                </div>
                <h3 className="mt-5 font-display text-2xl leading-tight text-forest">
                  {selectedPackage.name}
                </h3>
                <p className="mt-2 text-xs text-muted">
                  {selectedPackage.destination.name},{' '}
                  {selectedPackage.destination.country}
                </p>
                <dl className="mt-5 space-y-4 border-t border-forest/10 pt-5">
                  <div className="flex items-start justify-between gap-4 text-xs">
                    <dt className="flex items-center gap-2 text-muted">
                      <Clock3
                        aria-hidden="true"
                        size={15}
                        className="text-gold"
                      />
                      Duration
                    </dt>
                    <dd className="text-right font-medium text-ink">
                      {selectedPackage.durationDays} days ·{' '}
                      {selectedPackage.durationNights} nights
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 text-xs">
                    <dt className="flex items-center gap-2 text-muted">
                      <CalendarDays
                        aria-hidden="true"
                        size={15}
                        className="text-gold"
                      />
                      Travel date
                    </dt>
                    <dd className="text-right font-medium text-ink">
                      {formatTravelDate(travelDate)}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 text-xs">
                    <dt className="flex items-center gap-2 text-muted">
                      <Users
                        aria-hidden="true"
                        size={15}
                        className="text-gold"
                      />
                      Travelers
                    </dt>
                    <dd className="text-right font-medium text-ink">
                      {Number.isInteger(travelerCount) && travelerCount > 0
                        ? travelerCount
                        : 'Choose count'}
                    </dd>
                  </div>
                </dl>
                <div className="mt-5 space-y-3 border-t border-forest/10 pt-5 text-xs">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-muted">Price per person</span>
                    <span className="font-medium text-ink">
                      {formatCurrency(
                        selectedPackage.pricePerPerson,
                        selectedPackage.currency,
                      )}
                    </span>
                  </div>
                  <div className="flex items-end justify-between gap-4 border-t border-forest/10 pt-4">
                    <span className="font-semibold text-forest">
                      Estimated total
                    </span>
                    <span
                      aria-live="polite"
                      className="font-display text-2xl text-forest"
                    >
                      {totalPriceCents === null
                        ? '—'
                        : formatCurrencyCents(
                            totalPriceCents,
                            selectedPackage.currency,
                          )}
                    </span>
                  </div>
                  <p className="text-right text-[10px] leading-5 text-muted">
                    Estimate only; no payment is collected.
                  </p>
                </div>
              </>
            ) : (
              <p className="mt-4 text-sm leading-6 text-muted">
                Choose a journey above to see its destination, dates, and
                estimated total.
              </p>
            )}
          </aside>
        </div>
        </div>
      </Container>
    </>
  )
}

export default BookingPage
