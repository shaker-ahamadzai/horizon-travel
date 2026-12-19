import {
  ArrowDown,
  ArrowRight,
  CalendarDays,
  MapPin,
  Search,
  Users,
} from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import Button from '../ui/Button.jsx'
import Container from '../ui/Container.jsx'
import ImageTreatment from '../ui/ImageTreatment.jsx'

const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

function HeroAndSearch() {
  const reduceMotion = useReducedMotion()
  const navigate = useNavigate()
  const { register, handleSubmit } = useForm({
    defaultValues: {
      destination: '',
      month: '',
      travelers: '2 travelers',
    },
  })

  function onSearch() {
    navigate('/destinations')
  }

  return (
    <>
      <section className="relative isolate min-h-[680px] overflow-hidden bg-forest text-white sm:min-h-[740px] lg:min-h-[800px]">
        <ImageTreatment
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2400&q=90"
          alt="Expansive mountain landscape in soft early morning light"
          priority
          className="absolute inset-0 h-full w-full"
          imageClassName="object-[center_55%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101916]/75 via-[#101916]/35 to-[#101916]/5" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101916]/45 via-transparent to-[#101916]/20" />

        <Container className="relative flex min-h-[680px] items-center pb-24 pt-32 sm:min-h-[740px] sm:pb-28 sm:pt-36 lg:min-h-[800px]">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.75, ease: 'easeOut' }}
            className="max-w-3xl"
          >
            <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/80">
              Journeys with a sense of wonder
            </p>
            <h1 className="max-w-3xl font-display text-6xl font-medium leading-[0.98] tracking-[-0.035em] sm:text-7xl lg:text-[92px]">
              The world is waiting for you.
            </h1>
            <p className="mt-7 max-w-lg text-sm leading-7 text-white/85 sm:text-base sm:leading-8">
              Thoughtfully curated journeys for the places, people, and
              unexpected moments that stay with you.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button
                to="/destinations"
                variant="contrast"
              >
                Explore destinations
                <ArrowRight aria-hidden="true" size={16} />
              </Button>
              <Button to="/booking" variant="light">
                Plan your trip
              </Button>
            </div>
          </motion.div>
        </Container>

        <a
          href="#destination-search"
          className="absolute bottom-8 right-7 hidden items-center gap-3 text-[10px] uppercase tracking-[0.18em] text-white/75 transition hover:text-white sm:flex lg:right-12"
        >
          Find your next horizon
          <ArrowDown aria-hidden="true" size={15} />
        </a>
      </section>

      <section
        id="destination-search"
        className="relative z-10 -mt-12 scroll-mt-24 sm:-mt-[68px]"
      >
        <Container>
          <form
            onSubmit={handleSubmit(onSearch)}
            className="grid gap-3 border border-line bg-white p-4 shadow-[0_16px_55px_-35px_rgba(24,61,50,0.5)] sm:grid-cols-2 sm:p-6 lg:grid-cols-[1.4fr_1fr_1fr_auto] lg:items-end lg:gap-5 lg:px-7 lg:py-6"
          >
            <div>
              <label
                htmlFor="search-destination"
                className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em] text-muted"
              >
                Where to?
              </label>
              <div className="flex items-center gap-3 border-b border-line pb-2.5 focus-within:border-forest">
                <MapPin
                  aria-hidden="true"
                  size={17}
                  className="shrink-0 text-gold"
                />
                <input
                  id="search-destination"
                  type="search"
                  placeholder="Try Kyoto, Tuscany..."
                  autoComplete="off"
                  {...register('destination')}
                  className="min-w-0 flex-1 border-0 bg-transparent text-sm text-ink outline-none placeholder:text-muted/75"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="search-month"
                className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em] text-muted"
              >
                When
              </label>
              <div className="flex items-center gap-3 border-b border-line pb-2.5 focus-within:border-forest">
                <CalendarDays
                  aria-hidden="true"
                  size={17}
                  className="shrink-0 text-gold"
                />
                <select
                  id="search-month"
                  {...register('month')}
                  className="min-w-0 flex-1 appearance-none border-0 bg-transparent text-sm text-ink outline-none"
                >
                  <option value="">Any month</option>
                  {months.map((month) => (
                    <option key={month} value={month}>
                      {month}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="search-travelers"
                className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em] text-muted"
              >
                Travelers
              </label>
              <div className="flex items-center gap-3 border-b border-line pb-2.5 focus-within:border-forest">
                <Users
                  aria-hidden="true"
                  size={17}
                  className="shrink-0 text-gold"
                />
                <select
                  id="search-travelers"
                  {...register('travelers')}
                  className="min-w-0 flex-1 appearance-none border-0 bg-transparent text-sm text-ink outline-none"
                >
                  <option>1 traveler</option>
                  <option>2 travelers</option>
                  <option>3 travelers</option>
                  <option>4+ travelers</option>
                </select>
              </div>
            </div>

            <Button type="submit" className="w-full sm:col-span-2 lg:col-span-1">
              <Search aria-hidden="true" size={16} />
              Search
            </Button>
          </form>
        </Container>
      </section>
    </>
  )
}

export default HeroAndSearch
