import { z } from 'zod'
import { packages } from '../data/packages.js'

const packagesBySlug = new Map(
  packages.map((travelPackage) => [travelPackage.slug, travelPackage]),
)

function isFutureDate(dateValue) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateValue)) {
    return false
  }

  const [year, month, day] = dateValue.split('-').map(Number)
  const selectedDate = new Date(year, month - 1, day)

  if (
    selectedDate.getFullYear() !== year ||
    selectedDate.getMonth() !== month - 1 ||
    selectedDate.getDate() !== day
  ) {
    return false
  }

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  return selectedDate > today
}

const bookingSchema = z
  .object({
    packageSlug: z
      .string()
      .min(1, 'Please choose a travel package.')
      .refine((slug) => packagesBySlug.has(slug), {
        message: 'Please choose an available travel package.',
      }),
    travelDate: z
      .string()
      .min(1, 'Please select your preferred travel date.')
      .refine(isFutureDate, {
        message: 'Choose a valid date in the future.',
      }),
    travelers: z.coerce.number().int().min(1, 'Enter at least one traveler.'),
    fullName: z
      .string()
      .trim()
      .min(2, 'Enter your full name.')
      .max(100, 'Name must be 100 characters or fewer.'),
    email: z
      .string()
      .trim()
      .min(1, 'Enter your email address.')
      .email('Enter a valid email address.')
      .max(254, 'Email address is too long.'),
    phone: z
      .string()
      .trim()
      .min(1, 'Enter your phone number.')
      .refine((phone) => {
        const digitCount = phone.replace(/\D/g, '').length

        return (
          /^\+?[0-9][0-9\s().-]*$/.test(phone) &&
          digitCount >= 7 &&
          digitCount <= 15
        )
      }, 'Enter a valid phone number with 7–15 digits.'),
    specialRequests: z
      .string()
      .trim()
      .max(1000, 'Special requests must be 1,000 characters or fewer.'),
  })
  .superRefine((booking, context) => {
    const travelPackage = packagesBySlug.get(booking.packageSlug)

    if (
      travelPackage &&
      (booking.travelers < travelPackage.groupSize.min ||
        booking.travelers > travelPackage.groupSize.max)
    ) {
      context.addIssue({
        code: 'custom',
        path: ['travelers'],
        message: `Choose between ${travelPackage.groupSize.min} and ${travelPackage.groupSize.max} travelers for this journey.`,
      })
    }
  })

function getMinimumTravelDateString() {
  const firstAllowedDate = new Date()
  firstAllowedDate.setDate(firstAllowedDate.getDate() + 1)
  const year = firstAllowedDate.getFullYear()
  const month = String(firstAllowedDate.getMonth() + 1).padStart(2, '0')
  const day = String(firstAllowedDate.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export { bookingSchema, getMinimumTravelDateString }
