import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  Users,
} from 'lucide-react'
import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'
import Container from '../components/ui/Container.jsx'
import ImageTreatment from '../components/ui/ImageTreatment.jsx'
import PageMetadata from '../components/ui/PageMetadata.jsx'
import { formatCurrencyCents } from '../utils/bookingPricing.js'
import { getDemoBookingByReference } from '../utils/demoBookings.js'

function formatBookingDate(dateValue) {
  if (!dateValue) {
    return 'Date unavailable'
  }

  const [year, month, day] = dateValue.split('-').map(Number)

  return new Date(year, month - 1, day).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function BookingConfirmationPage() {
  const { bookingReference } = useParams()
  const { booking, storageError } = useMemo(() => {
    try {
      return {
        booking: getDemoBookingByReference(bookingReference),
        storageError: '',
      }
    } catch (error) {
      return {
        booking: null,
        storageError:
          error instanceof Error
            ? error.message
            : 'Saved demo bookings could not be opened.',
      }
    }
  }, [bookingReference])

  if (!booking) {
    return (
      <>
        <PageMetadata
          title="Demo booking not found | Horizon Travel"
          description="This demo booking reference could not be found in this browser. Check your saved demo bookings or explore available packages."
        />
        <Container className="py-16 sm:py-24">
          <div className="mx-auto max-w-2xl border border-line bg-white/60 p-6 sm:p-9">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
              {storageError ? 'Saved details unavailable' : 'Request not found'}
            </p>
            <h1 className="mt-3 font-display text-4xl font-medium leading-tight text-forest sm:text-5xl">
              {storageError
                ? 'We could not open this demo booking.'
                : 'We could not find that booking reference.'}
            </h1>
            <p className="mt-4 text-sm leading-7 text-muted">
              {storageError ||
                'Check the reference or visit your saved demo bookings to find another request.'}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button to="/booking/history" variant="secondary">
                My demo bookings
                <ArrowRight aria-hidden="true" size={15} />
              </Button>
              <Button to="/packages">
                Explore packages
                <ArrowRight aria-hidden="true" size={15} />
              </Button>
            </div>
          </div>
        </Container>
      </>
    )
  }

  return (
    <>
      <PageMetadata
        title="Demo booking request saved | Horizon Travel"
        description="Review your saved demo booking request, including the journey, traveler details, preferred date, and estimated total."
      />
      <Container className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1080px]">
        <div
          role="status"
          className="flex items-start gap-4 border border-forest/15 bg-forest px-5 py-6 text-white sm:px-8 sm:py-8"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#D4BC8D] text-forest">
            <Check aria-hidden="true" size={21} />
          </span>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D4BC8D]">
              Demo request saved
            </p>
            <h1 className="mt-2 font-display text-3xl leading-tight sm:text-4xl">
              Thank you, {booking.customer.fullName.split(' ')[0]}.
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/80">
              Your demo booking request is stored in this browser. This is not a
              confirmed reservation, and no travel has been booked.
            </p>
          </div>
        </div>

        <div className="mt-7 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-8">
          <section className="border border-line bg-white/60 p-5 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                  Your reference
                </p>
                <p className="mt-1 break-all font-display text-2xl text-forest sm:text-3xl">
                  {booking.reference}
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                  Request saved
                </p>
                <p className="mt-2 text-xs text-ink">
                  {new Date(booking.createdAt).toLocaleString('en-US', {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  })}
                </p>
              </div>
            </div>

            <h2 className="mt-6 font-display text-2xl text-forest">
              Journey details
            </h2>
            <dl className="mt-4 grid gap-5 sm:grid-cols-2">
              <div>
                <dt className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.13em] text-muted">
                  <CalendarDays
                    aria-hidden="true"
                    size={15}
                    className="text-gold"
                  />
                  Preferred travel date
                </dt>
                <dd className="mt-2 text-sm text-ink">
                  {formatBookingDate(booking.travelDate)}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.13em] text-muted">
                  <Users
                    aria-hidden="true"
                    size={15}
                    className="text-gold"
                  />
                  Travelers
                </dt>
                <dd className="mt-2 text-sm text-ink">
                  {booking.travelers}{' '}
                  {booking.travelers === 1 ? 'traveler' : 'travelers'}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.13em] text-muted">
                  <Clock3
                    aria-hidden="true"
                    size={15}
                    className="text-gold"
                  />
                  Duration
                </dt>
                <dd className="mt-2 text-sm text-ink">
                  {booking.package.durationDays} days ·{' '}
                  {booking.package.durationNights} nights
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.13em] text-muted">
                  Destination
                </dt>
                <dd className="mt-2 text-sm text-ink">
                  {booking.package.destination.name},{' '}
                  {booking.package.destination.country}
                </dd>
              </div>
            </dl>

            <h2 className="mt-8 border-t border-line pt-6 font-display text-2xl text-forest">
              Customer details
            </h2>
            <dl className="mt-4 grid gap-5 sm:grid-cols-2">
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.13em] text-muted">
                  Full name
                </dt>
                <dd className="mt-2 text-sm text-ink">
                  {booking.customer.fullName}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.13em] text-muted">
                  Email address
                </dt>
                <dd className="mt-2 break-all text-sm text-ink">
                  {booking.customer.email}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.13em] text-muted">
                  Phone number
                </dt>
                <dd className="mt-2 text-sm text-ink">
                  {booking.customer.phone}
                </dd>
              </div>
              {booking.customer.specialRequests && (
                <div className="sm:col-span-2">
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.13em] text-muted">
                    Special requests
                  </dt>
                  <dd className="mt-2 whitespace-pre-wrap text-sm leading-6 text-ink">
                    {booking.customer.specialRequests}
                  </dd>
                </div>
              )}
            </dl>
          </section>

          <aside className="h-fit overflow-hidden border border-line bg-[#EFEEE8]">
            <div className="relative aspect-[1.55] bg-forest">
              <ImageTreatment
                src={booking.package.mainImage?.src}
                alt={booking.package.mainImage?.alt || booking.package.name}
                className="absolute inset-0 h-full w-full"
              />
            </div>
            <div className="p-5 sm:p-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-gold-ink">
                Saved journey
              </p>
              <h2 className="mt-2 font-display text-2xl leading-tight text-forest">
                {booking.package.name}
              </h2>
              <p className="mt-2 text-xs text-muted">
                {formatCurrencyCents(
                  booking.package.pricePerPersonCents,
                  booking.package.currency,
                )}{' '}
                per person
              </p>
              <div className="mt-5 flex items-center justify-between gap-3 border-t border-forest/10 pt-4">
                <span className="text-xs font-medium text-forest">
                  Estimated total
                </span>
                <span className="font-display text-2xl text-forest">
                  {formatCurrencyCents(
                    booking.totalPriceCents,
                    booking.package.currency,
                  )}
                </span>
              </div>
              <p className="mt-3 text-[10px] leading-5 text-muted">
                Estimate only. This demo request does not reserve travel or
                collect payment.
              </p>
              <Link
                to={`/packages/${booking.package.slug}`}
                className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-forest transition hover:text-gold-ink"
              >
                View package details
                <ArrowRight aria-hidden="true" size={14} />
              </Link>
            </div>
          </aside>
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          <Button to="/" variant="secondary">
            Return to home
          </Button>
          <Button to="/packages">
            Explore more packages
            <ArrowRight aria-hidden="true" size={15} />
          </Button>
          <Button to="/booking/history" variant="secondary">
            My demo bookings
          </Button>
        </div>
        </div>
      </Container>
    </>
  )
}

export default BookingConfirmationPage
