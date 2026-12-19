import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import SharedLayout from '../components/layout/SharedLayout.jsx'
import PlaceholderPage from '../pages/PlaceholderPage.jsx'

const HomePage = lazy(() => import('../pages/HomePage.jsx'))
const DestinationsPage = lazy(() =>
  import('../pages/DestinationsPage.jsx'),
)
const DestinationDetailPage = lazy(() =>
  import('../pages/DestinationDetailPage.jsx'),
)
const PackagesPage = lazy(() => import('../pages/PackagesPage.jsx'))
const PackageDetailPage = lazy(() =>
  import('../pages/PackageDetailPage.jsx'),
)
const BookingPage = lazy(() => import('../pages/BookingPage.jsx'))
const BookingConfirmationPage = lazy(() =>
  import('../pages/BookingConfirmationPage.jsx'),
)
const DemoBookingsPage = lazy(() =>
  import('../pages/DemoBookingsPage.jsx'),
)
const AboutPage = lazy(() => import('../pages/AboutPage.jsx'))
const ContactPage = lazy(() => import('../pages/ContactPage.jsx'))

function PageLoading() {
  return (
    <div
      role="status"
      className="flex min-h-[65vh] items-center justify-center text-sm text-muted"
    >
      Finding your next horizon…
    </div>
  )
}

function AppRoutes() {
  return (
    <Routes>
      <Route element={<SharedLayout />}>
        <Route
          index
          element={
            <Suspense fallback={<PageLoading />}>
              <HomePage />
            </Suspense>
          }
        />
        <Route
          path="destinations"
          element={
            <Suspense fallback={<PageLoading />}>
              <DestinationsPage />
            </Suspense>
          }
        />
        <Route
          path="destinations/:destinationId"
          element={
            <Suspense fallback={<PageLoading />}>
              <DestinationDetailPage />
            </Suspense>
          }
        />
        <Route
          path="packages"
          element={
            <Suspense fallback={<PageLoading />}>
              <PackagesPage />
            </Suspense>
          }
        />
        <Route
          path="packages/:packageId"
          element={
            <Suspense fallback={<PageLoading />}>
              <PackageDetailPage />
            </Suspense>
          }
        />
        <Route
          path="booking/confirmation/:bookingReference"
          element={
            <Suspense fallback={<PageLoading />}>
              <BookingConfirmationPage />
            </Suspense>
          }
        />
        <Route
          path="booking/history"
          element={
            <Suspense fallback={<PageLoading />}>
              <DemoBookingsPage />
            </Suspense>
          }
        />
        <Route
          path="booking"
          element={
            <Suspense fallback={<PageLoading />}>
              <BookingPage />
            </Suspense>
          }
        />
        <Route
          path="about"
          element={
            <Suspense fallback={<PageLoading />}>
              <AboutPage />
            </Suspense>
          }
        />
        <Route
          path="contact"
          element={
            <Suspense fallback={<PageLoading />}>
              <ContactPage />
            </Suspense>
          }
        />
        <Route
          path="*"
          element={
            <PlaceholderPage
              eyebrow="Page not found"
              title="This path is not on the map."
              description="The page you’re looking for may have moved or may not exist."
            />
          }
        />
      </Route>
    </Routes>
  )
}

export default AppRoutes
