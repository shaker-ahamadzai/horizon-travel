import {
  ArrowUpRight,
  Compass,
  Menu,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import Button from '../ui/Button.jsx'
import Container from '../ui/Container.jsx'

const navigation = [
  { label: 'Home', to: '/', end: true },
  { label: 'Destinations', to: '/destinations' },
  { label: 'Packages', to: '/packages' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

const footerLinks = [
  { label: 'Destinations', to: '/destinations' },
  { label: 'Travel packages', to: '/packages' },
  { label: 'About Horizon', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

function SharedLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const isDestinationPage =
    pathname === '/destinations' || pathname.startsWith('/destinations/')
  const isPackagePage =
    pathname === '/packages' || pathname.startsWith('/packages/')
  const isBookingPage =
    pathname === '/booking' || pathname.startsWith('/booking/')
  const isEditorialPage = pathname === '/about' || pathname === '/contact'
  const hasFullBleedContent =
    isHome ||
    isDestinationPage ||
    isPackagePage ||
    isBookingPage ||
    isEditorialPage

  const navLinkClass = ({ isActive }) =>
    `relative py-2 text-sm transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform hover:after:scale-x-100 ${
      isHome
        ? isActive
          ? 'text-white after:scale-x-100'
          : 'text-white/85 hover:text-white'
        : isActive
          ? 'text-gold-ink after:scale-x-100'
          : 'text-ink/70 hover:text-forest'
    }`

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only fixed left-4 top-4 z-50 border border-forest bg-canvas px-4 py-3 text-sm text-forest focus:not-sr-only focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-gold"
      >
        Skip to main content
      </a>
      <header
        className={`z-30 w-full ${
          isHome
            ? 'absolute inset-x-0 top-0 bg-gradient-to-b from-black/40 to-transparent'
            : 'sticky top-0 border-b border-line bg-canvas/95 backdrop-blur-md'
        }`}
      >
        <Container className="py-4 sm:py-5">
          <div className="flex min-h-10 items-center justify-between gap-6">
            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className={`flex shrink-0 items-center gap-2.5 ${
                isHome ? 'text-white' : 'text-forest'
              }`}
              aria-label="Horizon Travel home"
            >
              <Compass aria-hidden="true" size={25} strokeWidth={1.5} />
              <span className="font-display text-[22px] tracking-tight">
                Horizon <span className="text-gold">Travel</span>
              </span>
            </Link>

            <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
              {navigation.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={navLinkClass}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="hidden lg:block">
              <Button
                to="/booking"
                variant={isHome ? 'light' : 'primary'}
                className="min-h-10 px-5 py-2 text-xs"
              >
                Plan your trip
                <ArrowUpRight aria-hidden="true" size={15} />
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              className={`inline-flex h-10 w-10 items-center justify-center border border-current/30 lg:hidden ${
                isHome ? 'text-white' : 'text-forest'
              }`}
            >
              {isMenuOpen ? (
                <X aria-hidden="true" size={20} />
              ) : (
                <Menu aria-hidden="true" size={20} />
              )}
            </button>
          </div>

          <div
            id="mobile-navigation"
            className={`mt-4 border-t ${
              isHome
                ? 'border-white/20 bg-forest/95 text-white'
                : 'border-line bg-canvas text-forest'
            } ${isMenuOpen ? 'block' : 'hidden'} lg:hidden`}
          >
            <nav className="flex flex-col gap-1 px-4 py-4" aria-label="Mobile navigation">
              {navigation.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    `px-2 py-2.5 text-sm font-semibold ${
                      isHome
                        ? isActive
                          ? 'text-white'
                          : 'text-white/80'
                        : isActive
                          ? 'text-gold-ink'
                          : 'text-ink/75'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Button
                to="/booking"
                variant={isHome ? 'light' : 'primary'}
                onClick={() => setIsMenuOpen(false)}
                className="mt-2 self-start"
              >
                Plan your trip
                <ArrowUpRight aria-hidden="true" size={15} />
              </Button>
            </nav>
          </div>
        </Container>
      </header>

      <main
        id="main-content"
        tabIndex="-1"
        className={
          `focus:outline-none ${
            hasFullBleedContent
            ? 'flex-1'
            : 'flex flex-1 items-center px-5 py-14 sm:px-8 sm:py-16 lg:px-12'
          }`
        }
      >
        {hasFullBleedContent ? (
          <Outlet />
        ) : (
          <div className="mx-auto w-full max-w-[1320px]">
            <Outlet />
          </div>
        )}
      </main>

      <footer className="border-t border-line bg-[#F0EFE9]">
        <Container className="py-12 sm:py-14">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_0.8fr] lg:gap-12">
            <div>
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-forest"
                aria-label="Horizon Travel home"
              >
                <Compass aria-hidden="true" size={22} strokeWidth={1.5} />
                <span className="font-display text-xl">
                  Horizon <span className="text-gold">Travel</span>
                </span>
              </Link>
              <p className="mt-4 max-w-xs text-sm leading-6 text-muted">
                Thoughtfully made journeys for a world that never stops
                surprising us.
              </p>
            </div>

            <div>
              <h2 className="text-[10px] font-semibold uppercase tracking-[0.17em] text-forest">
                Explore
              </h2>
              <ul className="mt-4 space-y-3">
                {footerLinks.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-sm text-muted transition hover:text-forest"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/booking"
                    className="text-sm text-muted transition hover:text-forest"
                  >
                    Plan your trip
                  </Link>
                </li>
                <li>
                  <Link
                    to="/booking/history"
                    className="text-sm text-muted transition hover:text-forest"
                  >
                    My demo bookings
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-[10px] font-semibold uppercase tracking-[0.17em] text-forest">
                Say hello
              </h2>
              <p className="mt-4 text-[10px] uppercase tracking-[0.12em] text-muted">
                Sample contact details
              </p>
              <a
                href="mailto:hello@horizontravel.example"
                className="mt-2 block text-sm text-ink transition hover:text-forest"
              >
                hello@horizontravel.example
              </a>
              <a
                href="tel:+15550100140"
                className="mt-2 block text-sm text-ink transition hover:text-forest"
              >
                +1 (555) 010-0140
              </a>
            </div>

            <div>
              <h2 className="text-[10px] font-semibold uppercase tracking-[0.17em] text-forest">
                Find us elsewhere
              </h2>
              <div className="mt-4 flex flex-col items-start gap-3">
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram (sample link)"
                  className="inline-flex items-center gap-1 text-sm text-muted transition hover:text-forest"
                >
                  Instagram
                  <ArrowUpRight aria-hidden="true" size={14} />
                </a>
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook (sample link)"
                  className="inline-flex items-center gap-1 text-sm text-muted transition hover:text-forest"
                >
                  Facebook
                  <ArrowUpRight aria-hidden="true" size={14} />
                </a>
              </div>
              <p className="mt-3 text-[10px] text-muted">
                Sample social links
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-forest/10 pt-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>© Horizon Travel. All rights reserved.</p>
            <p>Go thoughtfully. Come back changed.</p>
          </div>
        </Container>
      </footer>
    </div>
  )
}

export default SharedLayout
