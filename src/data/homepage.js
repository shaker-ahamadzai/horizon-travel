import { destinations } from './destinations.js'
import { packages } from './packages.js'

export const featuredDestinations = destinations.slice(0, 5)

export const curatedPackages = packages.slice(0, 3)

export const guestStories = [
  {
    quote:
      'Every detail felt considered, but never over-planned. We came home feeling like we had really been somewhere.',
    name: 'Marina L.',
    location: 'New York, USA',
    journey: 'A week in Kyoto',
  },
  {
    quote:
      'The kind of trip that gives you stories for years. Our guide made the landscape feel personal, not just beautiful.',
    name: 'Thomas & Elise R.',
    location: 'Copenhagen, Denmark',
    journey: 'Patagonia, slowly',
  },
  {
    quote:
      'Horizon understood that we wanted time to wander. The little moments became the ones we remember most.',
    name: 'Amara S.',
    location: 'Toronto, Canada',
    journey: 'The Amalfi Coast',
  },
]
