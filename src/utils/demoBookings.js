import { amountToCents, calculateTotalCents } from './bookingPricing.js'

const storageKey = 'horizonTravel.demoBookings.v1'

function isBookingRecord(booking) {
  const packageDetails = booking?.package
  const destination = packageDetails?.destination
  const customer = booking?.customer

  return (
    booking &&
    typeof booking === 'object' &&
    typeof booking.reference === 'string' &&
    booking.reference.length > 0 &&
    typeof booking.createdAt === 'string' &&
    Number.isFinite(Date.parse(booking.createdAt)) &&
    /^\d{4}-\d{2}-\d{2}$/.test(booking.travelDate) &&
    Number.isInteger(booking.travelers) &&
    booking.travelers > 0 &&
    Number.isSafeInteger(booking.totalPriceCents) &&
    booking.totalPriceCents >= 0 &&
    packageDetails &&
    typeof packageDetails.id === 'string' &&
    typeof packageDetails.slug === 'string' &&
    typeof packageDetails.name === 'string' &&
    Number.isSafeInteger(packageDetails.pricePerPersonCents) &&
    packageDetails.pricePerPersonCents >= 0 &&
    packageDetails.currency === 'USD' &&
    Number.isInteger(packageDetails.durationDays) &&
    Number.isInteger(packageDetails.durationNights) &&
    destination &&
    typeof destination.slug === 'string' &&
    typeof destination.name === 'string' &&
    typeof destination.country === 'string' &&
    packageDetails.mainImage &&
    typeof packageDetails.mainImage.src === 'string' &&
    typeof packageDetails.mainImage.alt === 'string' &&
    customer &&
    typeof customer.fullName === 'string' &&
    typeof customer.email === 'string' &&
    typeof customer.phone === 'string' &&
    typeof customer.specialRequests === 'string'
  )
}

function readDemoBookings() {
  try {
    const storedValue = window.localStorage.getItem(storageKey)

    if (!storedValue) {
      return []
    }

    const bookings = JSON.parse(storedValue)

    if (!Array.isArray(bookings) || !bookings.every(isBookingRecord)) {
      throw new Error('Saved demo bookings have an invalid format.')
    }

    return bookings
  } catch (error) {
    throw new Error(
      'Unable to read demo bookings from this browser. Check browser storage and try again.',
      { cause: error },
    )
  }
}

function generateReference(existingReferences) {
  const date = new Date().toISOString().slice(0, 10).replaceAll('-', '')

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const token =
      typeof globalThis.crypto?.randomUUID === 'function'
        ? globalThis.crypto.randomUUID().slice(0, 8).toUpperCase()
        : Math.random().toString(16).slice(2, 10).toUpperCase()
    const reference = `HT-${date}-${token}`

    if (!existingReferences.has(reference)) {
      return reference
    }
  }

  throw new Error('A unique booking reference could not be generated.')
}

function saveDemoBooking({ travelPackage, travelDate, travelers, customer }) {
  const bookings = readDemoBookings()
  const reference = generateReference(
    new Set(bookings.map((booking) => booking.reference)),
  )
  const pricePerPersonCents = amountToCents(travelPackage.pricePerPerson)
  const booking = {
    reference,
    createdAt: new Date().toISOString(),
    package: {
      id: travelPackage.id,
      slug: travelPackage.slug,
      name: travelPackage.name,
      shortDescription: travelPackage.shortDescription,
      experienceCategory: travelPackage.experienceCategory,
      destination: {
        slug: travelPackage.destination.slug,
        name: travelPackage.destination.name,
        country: travelPackage.destination.country,
      },
      durationDays: travelPackage.durationDays,
      durationNights: travelPackage.durationNights,
      groupSize: { ...travelPackage.groupSize },
      pricePerPersonCents,
      currency: travelPackage.currency,
      mainImage: travelPackage.mainImage,
      gallery: travelPackage.gallery,
      accommodation: travelPackage.accommodation,
      includedServices: travelPackage.includedServices,
      excludedServices: travelPackage.excludedServices,
      itinerary: travelPackage.itinerary,
      highlights: travelPackage.highlights,
      availabilityDescription: travelPackage.availabilityDescription,
    },
    travelDate,
    travelers,
    customer: {
      fullName: customer.fullName,
      email: customer.email,
      phone: customer.phone,
      specialRequests: customer.specialRequests,
    },
    totalPriceCents: calculateTotalCents(
      travelPackage.pricePerPerson,
      travelers,
    ),
  }

  try {
    window.localStorage.setItem(
      storageKey,
      JSON.stringify([booking, ...bookings]),
    )
  } catch (error) {
    throw new Error(
      'This browser could not save the demo booking. Check available storage and try again.',
      { cause: error },
    )
  }

  return booking
}

function getDemoBookingByReference(reference) {
  return (
    readDemoBookings().find((booking) => booking.reference === reference) ||
    null
  )
}

export { getDemoBookingByReference, readDemoBookings, saveDemoBooking }
