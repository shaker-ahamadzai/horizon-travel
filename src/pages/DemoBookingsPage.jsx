import { ArrowLeft, ArrowRight, CalendarDays, Users } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'
import Container from '../components/ui/Container.jsx'
import ImageTreatment from '../components/ui/ImageTreatment.jsx'
import PageMetadata from '../components/ui/PageMetadata.jsx'
import { formatCurrencyCents } from '../utils/bookingPricing.js'
import { readDemoBookings } from '../utils/demoBookings.js'

function formatDate(dateValue) {
  const [year, month, day] = dateValue.split('-').map(Number)

  return new Date(year, month - 1, day).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function formatCreatedDate(dateValue) {
  return new Date(dateValue).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

function DemoBookingsPage() {
  const [savedBookings] = useState(() => {
    try {
      return { bookings: readDemoBookings(), error: '' }
    } catch (error) {
      return {
        bookings: [],
        error:
          error instanceof Error
            ? error.message
            : 'Saved demo bookings could not be opened.',
      }
    }
  })
  const bookings = [...savedBookings.bookings].sort(
    (first, second) =>
      new Date(second.createdAt).getTime() -
      new Date(first.createdAt).getTime(),
  )

  return (
    <>
      <PageMetadata
        title="My demo bookings | Horizon Travel"
        description="View and reopen the demo travel requests saved in this browser. These entries are not real reservations."
      />
      <Container className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1120px]">
        <Link
          to="/booking"
          className="inline-flex items-center gap-2 text-xs text-muted transition hover:text-forest"
        >
          <ArrowLeft aria-hidden="true" size={15} />
          Plan a journey
        </Link>
        <div className="mt-7 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
              Saved in this browser
            </p>
            <h1 className="font-display text-5xl font-medium leading-tight text-forest sm:text-6xl">
              My demo bookings
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted sm:text-base">
              Revisit the demo requests saved on this device. These are not real
              reservations.
            </p>
          </div>
          <Button to="/booking" variant="secondary">
            Create a demo request
            <ArrowRight aria-hidden="true" size={15} />
          </Button>
        </div>

        {savedBookings.error ? (
          <p
            role="alert"
            className="mt-8 border-l-2 border-red-700 bg-red-50 px-4 py-4 text-sm leading-6 text-red-900"
          >
            {savedBookings.error}
          </p>
        ) : bookings.length > 0 ? (
          <div className="mt-9 grid gap-5 md:grid-cols-2">
            {bookings.map((booking) => (
              <Link
                key={booking.reference}
                to={`/booking/confirmation/${encodeURIComponent(booking.reference)}`}
                className="group grid overflow-hidden border border-line bg-white/65 transition hover:-translate-y-0.5 hover:border-forest/30 hover:shadow-[0_16px_40px_-28px_rgba(24,61,50,0.5)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:grid-cols-[160px_minmax(0,1fr)]"
              >
                <div className="relative aspect-[1.7] bg-forest sm:aspect-auto">
                  <ImageTreatment
                    src={booking.package.mainImage?.src}
                    alt={booking.package.mainImage?.alt || booking.package.name}
                    className="absolute inset-0 h-full w-full"
                    imageClassName="transition duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="min-w-0 p-5">
                  <p className="break-all text-[10px] font-semibold uppercase tracking-[0.12em] text-gold-ink">
                    {booking.reference}
                  </p>
                  <h2 className="mt-2 font-display text-2xl leading-tight text-forest">
                    {booking.package.name}
                  </h2>
                  <p className="mt-1 text-xs text-muted">
                    {booking.package.destination.name},{' '}
                    {booking.package.destination.country}
                  </p>
                  <dl className="mt-4 space-y-2 border-t border-line pt-4">
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <dt className="flex items-center gap-2 text-muted">
                        <CalendarDays
                          aria-hidden="true"
                          size={14}
                          className="text-gold"
                        />
                        Travel date
                      </dt>
                      <dd className="text-right text-ink">
                        {formatDate(booking.travelDate)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <dt className="flex items-center gap-2 text-muted">
                        <Users
                          aria-hidden="true"
                          size={14}
                          className="text-gold"
                        />
                        Travelers
                      </dt>
                      <dd className="text-ink">{booking.travelers}</dd>
                    </div>
                  </dl>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
                    <span className="text-[10px] text-muted">
                      Saved {formatCreatedDate(booking.createdAt)}
                    </span>
                    <span className="text-xs font-semibold text-forest">
                      {formatCurrencyCents(
                        booking.totalPriceCents,
                        booking.package.currency,
                      )}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="mt-9 flex min-h-[300px] flex-col items-center justify-center border border-dashed border-line bg-white/35 px-5 text-center">
            <h2 className="font-display text-3xl text-forest">
              No demo bookings saved yet.
            </h2>
            <p className="mt-2 max-w-md text-sm leading-6 text-muted">
              When you save a demo booking request, its reference and details
              will be available here in this browser.
            </p>
            <Button to="/packages" className="mt-6">
              Explore travel packages
              <ArrowRight aria-hidden="true" size={15} />
            </Button>
          </div>
        )}
        </div>
      </Container>
    </>
  )
}

export default DemoBookingsPage
