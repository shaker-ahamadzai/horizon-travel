import { destinations } from './destinations.js'

function imageUrl(photoId, width = 1400) {
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=85`
}

const destinationBySlug = new Map(
  destinations.map((destination) => [destination.slug, destination]),
)

const packageEntries = [
  {
    id: 'italy-slow-south',
    slug: 'slow-south-of-italy',
    name: 'The slow south of Italy',
    destinationSlug: 'amalfi-coast',
    shortDescription:
      'Ferry rides, hillside walks, and long lunches above the sea.',
    fullDescription:
      'Settle into the rhythm of the Amalfi Coast with a small, well-located base and room to explore by land and water. This journey pairs the celebrated coastal villages with quieter gardens, local tables, and an unhurried day on the sea.',
    mainImage: {
      photoId: 'photo-1533105079780-92b9be482077',
      alt: 'Pastel coastal homes overlooking the clear Mediterranean Sea',
    },
    gallery: [
      {
        photoId: 'photo-1516483638261-f4dbaf036963',
        alt: 'A hillside Italian village above the coast',
      },
      {
        photoId: 'photo-1533587851505-d119e13fa0d7',
        alt: 'A small Mediterranean harbor in warm afternoon light',
      },
    ],
    pricePerPerson: 3450,
    currency: 'USD',
    durationDays: 7,
    durationNights: 6,
    groupSize: { min: 2, max: 8 },
    experienceCategory: 'Coast & cuisine',
    accommodation: {
      style: 'Small coastal hotels',
      details:
        'Six nights in locally run, characterful stays selected for comfort, thoughtful service, and easy access to the coast.',
    },
    includedServices: [
      'Six nights’ accommodation with breakfast',
      'Private arrival transfer from Naples',
      'Ferry tickets for planned coastal days',
      'Guided Path of the Gods walk',
      'Local trip host by phone during your stay',
    ],
    excludedServices: [
      'International flights',
      'Travel insurance and personal expenses',
      'Meals and drinks not listed in the itinerary',
    ],
    itinerary: [
      {
        title: 'Arrive on the coast',
        description:
          'Meet your driver in Naples and settle into your coastal base.',
      },
      {
        title: 'A first look at Amalfi',
        description:
          'Get your bearings in the old town, then enjoy a relaxed welcome dinner.',
      },
      {
        title: 'Positano by ferry',
        description:
          'Spend the day exploring the lanes and waterfront at your own pace.',
      },
      {
        title: 'The Path of the Gods',
        description:
          'Walk a guided section of the high trail, with wide views over the sea.',
      },
      {
        title: 'Ravello gardens',
        description:
          'Visit the hilltop gardens and linger over lunch above the coast.',
      },
      {
        title: 'A day on the water',
        description:
          'Take a small-group boat outing to discover coves and quieter harbors.',
      },
      {
        title: 'A slow farewell',
        description:
          'Enjoy a final breakfast before your arranged transfer onward.',
      },
    ],
    highlights: [
      'Coastal villages explored by ferry',
      'A guided walk along the Path of the Gods',
      'Time in Ravello’s gardens',
    ],
    availabilityDescription:
      'Best from April to June and September to October; private dates can be requested.',
  },
  {
    id: 'japan-quiet-side',
    slug: 'quiet-side-of-japan',
    name: 'The quiet side of Japan',
    destinationSlug: 'kyoto',
    shortDescription:
      'Temple mornings, craft traditions, and a few days to simply wander.',
    fullDescription:
      'Travel through Kyoto with a thoughtful balance of historic places and everyday neighborhood life. A local host helps you find the right moments for temples, tea, and craft, while independent time keeps the journey personal.',
    mainImage: {
      photoId: 'photo-1493976040374-85c8e12f0c0e',
      alt: 'Traditional Kyoto street framed by historic Japanese architecture',
    },
    gallery: [
      {
        photoId: 'photo-1528164344705-47542687000d',
        alt: 'Mount Fuji rising above a Japanese city in winter haze',
      },
      {
        photoId: 'photo-1545569341-9eb8b30979d9',
        alt: 'Kyoto rooftops and surrounding hills under an evening sky',
      },
    ],
    pricePerPerson: 4280,
    currency: 'USD',
    durationDays: 10,
    durationNights: 9,
    groupSize: { min: 2, max: 8 },
    experienceCategory: 'Culture & craft',
    accommodation: {
      style: 'Ryokan and design-led hotels',
      details:
        'Nine nights split between intimate Kyoto stays, including one traditional inn with a private bath option.',
    },
    includedServices: [
      'Nine nights’ accommodation with breakfast',
      'Airport arrival transfer and rail passes for planned travel',
      'Private neighborhood walk with a local host',
      'Tea and craft experiences listed in the itinerary',
      'Luggage forwarding between selected stays',
    ],
    excludedServices: [
      'International flights',
      'Travel insurance and personal purchases',
      'Meals and local transport not listed as included',
    ],
    itinerary: [
      {
        title: 'Arrive in Kyoto',
        description:
          'Settle into your hotel and meet your local host for a gentle introduction.',
      },
      {
        title: 'Higashiyama at first light',
        description:
          'Walk quiet temple lanes before the city gathers pace.',
      },
      {
        title: 'Tea and tradition',
        description:
          'Join a small tea experience and learn about its daily rituals.',
      },
      {
        title: 'A day to explore',
        description:
          'Choose between a museum visit, riverside walk, or time in the markets.',
      },
      {
        title: 'Craft and community',
        description:
          'Meet a local maker and discover the care behind a traditional craft.',
      },
      {
        title: 'Arashiyama by foot',
        description:
          'Explore the western edge of Kyoto with time beyond the bamboo grove.',
      },
      {
        title: 'A slower neighborhood day',
        description:
          'Follow local recommendations for small shops, gardens, and lunch.',
      },
      {
        title: 'A day trip of your choice',
        description:
          'Use your rail pass for an independent visit to Nara or Uji.',
      },
      {
        title: 'One last Kyoto evening',
        description:
          'Enjoy an unhurried final evening and a meal of your choosing.',
      },
      {
        title: 'Departure',
        description:
          'Travel onward with a pre-arranged transfer or rail connection.',
      },
    ],
    highlights: [
      'A private walk through Kyoto’s historic neighborhoods',
      'Small-group tea and craft encounters',
      'Independent time to explore beyond the main sights',
    ],
    availabilityDescription:
      'Available year-round; spring and autumn dates are especially popular and should be reserved early.',
  },
  {
    id: 'patagonia-trail',
    slug: 'patagonia-beyond-the-trail',
    name: 'Patagonia, beyond the trail',
    destinationSlug: 'patagonia',
    shortDescription:
      'Open horizons, guided day walks, and comfortable stays close to the peaks.',
    fullDescription:
      'See Patagonia without rushing from trailhead to trailhead. This journey pairs a welcoming base near El Chaltén with time in Torres del Paine, locally guided walks, and flexible days for the region’s famously changeable weather.',
    mainImage: {
      photoId: 'photo-1464822759023-fed622ff2c3b',
      alt: 'Snow-capped peaks rising above a rugged mountain landscape',
    },
    gallery: [
      {
        photoId: 'photo-1500530855697-b586d89ba3ee',
        alt: 'A remote road crossing a dramatic southern landscape',
      },
      {
        photoId: 'photo-1472396961693-142e6e269027',
        alt: 'Wildlife moving through a wide Patagonian landscape',
      },
    ],
    pricePerPerson: 5190,
    currency: 'USD',
    durationDays: 9,
    durationNights: 8,
    groupSize: { min: 2, max: 8 },
    experienceCategory: 'Wild landscapes',
    accommodation: {
      style: 'Mountain lodges and local guesthouses',
      details:
        'Eight nights in comfortable, locally operated stays, selected for warm hospitality and access to the day’s route.',
    },
    includedServices: [
      'Eight nights’ accommodation',
      'Daily breakfast and two trail lunches',
      'Ground transfers between planned bases',
      'Two guided day hikes with local specialists',
      'Park entry fees listed in the itinerary',
    ],
    excludedServices: [
      'International and regional flights',
      'Travel insurance and personal trekking equipment',
      'Meals and park fees not listed as included',
    ],
    itinerary: [
      {
        title: 'Arrive in El Calafate',
        description:
          'Meet your local host and enjoy a relaxed first evening.',
      },
      {
        title: 'Transfer to El Chaltén',
        description:
          'Travel north through open steppe with photo stops along the way.',
      },
      {
        title: 'A guided valley walk',
        description:
          'Choose a route suited to the weather and your walking pace.',
      },
      {
        title: 'A day to follow the forecast',
        description:
          'Keep plans flexible for a shorter walk, a viewpoint, or a quiet day in town.',
      },
      {
        title: 'Cross into Chile',
        description:
          'Travel toward Torres del Paine with time to enjoy the changing landscape.',
      },
      {
        title: 'Torres del Paine with a guide',
        description:
          'Explore a signature trail with a local guide and a packed lunch.',
      },
      {
        title: 'Lakes and wildlife',
        description:
          'Take a scenic drive with short walks and time to observe the park.',
      },
      {
        title: 'Return to El Calafate',
        description:
          'Travel back with an overnight stop and an easy final evening.',
      },
      {
        title: 'Departure',
        description:
          'Enjoy breakfast before your onward transfer.',
      },
    ],
    highlights: [
      'Guided walks in El Chaltén and Torres del Paine',
      'Flexible scheduling for Patagonia’s changing weather',
      'Scenic overland travel through the southern Andes',
    ],
    availabilityDescription:
      'Seasonal departures run from November through March; exact routes depend on conditions.',
  },
  {
    id: 'morocco-medina-mountains',
    slug: 'medina-and-mountains',
    name: 'Medina, mountains & mint tea',
    destinationSlug: 'marrakech',
    shortDescription:
      'A few layered days in Marrakech with a thoughtful Atlas foothills escape.',
    fullDescription:
      'Begin in Marrakech’s medina, where a local guide opens doors to its craft, food, and history. Then trade the city’s lively lanes for the quieter foothills of the Atlas, returning with a richer sense of the region.',
    mainImage: {
      photoId: 'photo-1539020140153-e479b8c22e70',
      alt: 'Warm-toned Moroccan architecture and streets in Marrakech',
    },
    gallery: [
      {
        photoId: 'photo-1489749798305-4fea3ae63d43',
        alt: 'Intricate tilework and carved details in a Moroccan courtyard',
      },
      {
        photoId: 'photo-1516026672322-bc52d61a55d5',
        alt: 'A quiet garden framed by the warm colors of Morocco',
      },
    ],
    pricePerPerson: 2690,
    currency: 'USD',
    durationDays: 6,
    durationNights: 5,
    groupSize: { min: 2, max: 8 },
    experienceCategory: 'Culture & cuisine',
    accommodation: {
      style: 'Riad and mountain guesthouse',
      details:
        'Five nights in welcoming, locally run stays with courtyard character and a relaxed pace.',
    },
    includedServices: [
      'Five nights’ accommodation with breakfast',
      'Airport transfers and private intercity transport',
      'Guided medina walk and market tasting',
      'One Atlas foothills excursion with a local host',
      'Two lunches during guided experiences',
    ],
    excludedServices: [
      'International flights',
      'Travel insurance and personal purchases',
      'Dinners and drinks not listed as included',
    ],
    itinerary: [
      {
        title: 'Arrive in Marrakech',
        description:
          'Transfer to your riad and settle in with a welcome mint tea.',
      },
      {
        title: 'The medina with a local guide',
        description:
          'Explore historic lanes, small workshops, and a neighborhood market.',
      },
      {
        title: 'Gardens and palaces',
        description:
          'Visit a selected garden and palace, with free time in the afternoon.',
      },
      {
        title: 'Atlas foothills',
        description:
          'Travel to a nearby village for a gentle walk and hosted lunch.',
      },
      {
        title: 'A day at your own pace',
        description:
          'Choose a hammam, an independent shopping walk, or a relaxed café day.',
      },
      {
        title: 'Departure',
        description:
          'Enjoy breakfast before your arranged transfer to the airport.',
      },
    ],
    highlights: [
      'A guided introduction to the medina and its makers',
      'A hosted excursion to the Atlas foothills',
      'Time for gardens, hammam, and unhurried meals',
    ],
    availabilityDescription:
      'Comfortable travel weather is most common from March to May and September to November.',
  },
  {
    id: 'bali-island-time',
    slug: 'bali-island-time',
    name: 'Bali, with room to breathe',
    destinationSlug: 'bali',
    shortDescription:
      'Terrace walks inland, restorative island time, and an easy coastal finish.',
    fullDescription:
      'Stay long enough to feel Bali’s distinct rhythms. Begin among Ubud’s green lanes, meet local hosts who share their crafts and food traditions, then finish beside the coast with generous time for rest and the sea.',
    mainImage: {
      photoId: 'photo-1537996194471-e657df975ab4',
      alt: 'Lush tropical landscape and temple architecture in Bali',
    },
    gallery: [
      {
        photoId: 'photo-1530789253388-582c481c54b0',
        alt: 'A peaceful tropical shoreline with clear island water',
      },
      {
        photoId: 'photo-1573790387438-4da905039392',
        alt: 'Green rice fields stepping down a Balinese hillside',
      },
    ],
    pricePerPerson: 2890,
    currency: 'USD',
    durationDays: 8,
    durationNights: 7,
    groupSize: { min: 2, max: 8 },
    experienceCategory: 'Island & wellbeing',
    accommodation: {
      style: 'Garden retreats and a small beach hotel',
      details:
        'Seven nights split between a quiet Ubud retreat and a relaxed coastal stay.',
    },
    includedServices: [
      'Seven nights’ accommodation with breakfast',
      'Private airport and inter-hotel transfers',
      'Guided rice terrace walk with a local host',
      'One Balinese cooking session',
      'Daily local support during your stay',
    ],
    excludedServices: [
      'International flights',
      'Travel insurance and personal expenses',
      'Spa treatments and meals not listed as included',
    ],
    itinerary: [
      {
        title: 'Arrive in Bali',
        description:
          'Meet your driver and settle into your garden retreat in Ubud.',
      },
      {
        title: 'A gentle introduction',
        description:
          'Explore nearby lanes and enjoy an afternoon at your own pace.',
      },
      {
        title: 'Rice terraces and village paths',
        description:
          'Walk with a local host through the island’s working landscape.',
      },
      {
        title: 'Food and family traditions',
        description:
          'Learn to prepare a few local dishes in a small-group cooking session.',
      },
      {
        title: 'A day to restore',
        description:
          'Choose a spa visit, a slow café morning, or a short temple excursion.',
      },
      {
        title: 'Transfer to the coast',
        description:
          'Travel south and check into your coastal stay.',
      },
      {
        title: 'Island time',
        description:
          'Leave the day open for the beach, a surf lesson, or a sunset walk.',
      },
      {
        title: 'Departure',
        description:
          'Enjoy a final breakfast before your airport transfer.',
      },
    ],
    highlights: [
      'A guided walk through a living rice-growing landscape',
      'A small-group Balinese cooking experience',
      'A few unplanned days split between inland and coast',
    ],
    availabilityDescription:
      'Available year-round; April to October is typically drier. Private dates can be requested.',
  },
  {
    id: 'portugal-city-coast',
    slug: 'lisbon-city-and-coast',
    name: 'Lisbon, then the coast',
    destinationSlug: 'lisbon',
    shortDescription:
      'Neighborhood discoveries, river views, and a quiet coastal day trip.',
    fullDescription:
      'Get to know Lisbon one neighborhood at a time, with a local guide to set the scene and plenty of independent time for cafés, viewpoints, and galleries. A coastal day out adds a change of pace before an easy final evening in the city.',
    mainImage: {
      photoId: 'photo-1555881400-74d7acaacd8b',
      alt: 'Historic Lisbon rooftops and colorful buildings in warm light',
    },
    gallery: [
      {
        photoId: 'photo-1506377585622-bedcbb027afc',
        alt: 'A Lisbon street with patterned tiles and historic architecture',
      },
      {
        photoId: 'photo-1509391366360-2e959784a276',
        alt: 'A broad view of Lisbon beneath a bright evening sky',
      },
    ],
    pricePerPerson: 2390,
    currency: 'USD',
    durationDays: 6,
    durationNights: 5,
    groupSize: { min: 2, max: 8 },
    experienceCategory: 'City & coast',
    accommodation: {
      style: 'Independent boutique hotel',
      details:
        'Five nights in a small central hotel with breakfast and easy access to transit.',
    },
    includedServices: [
      'Five nights’ accommodation with breakfast',
      'Airport transfers by private car',
      'Half-day neighborhood walk with a local guide',
      'Coastal day trip by rail with a local host',
      'Transit card for the first two days',
    ],
    excludedServices: [
      'International flights',
      'Travel insurance and personal purchases',
      'Meals and museum tickets not listed as included',
    ],
    itinerary: [
      {
        title: 'Arrive in Lisbon',
        description:
          'Transfer to your hotel and enjoy a relaxed first evening.',
      },
      {
        title: 'Old Lisbon, with a local',
        description:
          'Walk through historic lanes and learn how the city’s neighborhoods fit together.',
      },
      {
        title: 'A day for museums and markets',
        description:
          'Choose a museum, browse local shops, or linger over a long lunch.',
      },
      {
        title: 'Out to the coast',
        description:
          'Take the train for a coastal day with time for a seaside walk.',
      },
      {
        title: 'A final Lisbon evening',
        description:
          'Keep the day open for a viewpoint, a gallery, or a favorite café.',
      },
      {
        title: 'Departure',
        description:
          'Enjoy breakfast before your airport transfer.',
      },
    ],
    highlights: [
      'A local-led introduction to Lisbon’s old neighborhoods',
      'An easy rail day trip to the coast',
      'Plenty of independent time to follow your own interests',
    ],
    availabilityDescription:
      'Available year-round; spring and early autumn bring mild days and comfortable walking weather.',
  },
  {
    id: 'tanzania-serengeti',
    slug: 'serengeti-safari-camp',
    name: 'Serengeti, guided by the wild',
    destinationSlug: 'serengeti',
    shortDescription:
      'Small-camp stays and patient wildlife viewing with expert local guides.',
    fullDescription:
      'A considered safari is about more than sightings. Travel with experienced guides who read the landscape, spend several nights in a small camp, and keep the schedule flexible enough to follow the Serengeti’s seasonal wildlife movements responsibly.',
    mainImage: {
      photoId: 'photo-1516426122078-c23e76319801',
      alt: 'Wildlife roaming across an open East African savanna',
    },
    gallery: [
      {
        photoId: 'photo-1549366021-9f761d450615',
        alt: 'A herd of elephants crossing a golden grassland',
      },
      {
        photoId: 'photo-1551632811-561732d1e306',
        alt: 'A safari vehicle following a guide through the African plains',
      },
    ],
    pricePerPerson: 6840,
    currency: 'USD',
    durationDays: 7,
    durationNights: 6,
    groupSize: { min: 2, max: 6 },
    experienceCategory: 'Wildlife safari',
    accommodation: {
      style: 'Small mobile safari camp',
      details:
        'Six nights in a comfortable tented camp with private facilities and a low-impact footprint.',
    },
    includedServices: [
      'Six nights’ camp accommodation and full board',
      'Park entry fees for the listed itinerary',
      'Private 4x4 vehicle with an experienced local guide',
      'Scheduled airstrip transfers within the Serengeti',
      'Drinking water during game drives',
    ],
    excludedServices: [
      'International and regional flights to Tanzania',
      'Visa, travel insurance, and personal expenses',
      'Guide gratuities and premium alcoholic beverages',
    ],
    itinerary: [
      {
        title: 'Arrive in Arusha',
        description:
          'Meet your safari host, review the route, and rest before the early start.',
      },
      {
        title: 'Into the Serengeti',
        description:
          'Fly to the park and begin a guided drive toward camp.',
      },
      {
        title: 'Central plains',
        description:
          'Spend the day exploring the Seronera area with time for a picnic lunch.',
      },
      {
        title: 'Follow the season',
        description:
          'Your guide plans a route around current wildlife movements and conditions.',
      },
      {
        title: 'A quieter day in the bush',
        description:
          'Choose a shorter drive and spend the warmest hours at camp.',
      },
      {
        title: 'A final full day',
        description:
          'Enjoy one more early drive and a relaxed afternoon in the landscape.',
      },
      {
        title: 'Return to Arusha',
        description:
          'Transfer to the airstrip for your onward flight.',
      },
    ],
    highlights: [
      'A private vehicle and experienced local guide',
      'Small-camp accommodation with a low-impact approach',
      'Flexible game drives shaped around seasonal conditions',
    ],
    availabilityDescription:
      'Year-round departures; wildlife patterns change seasonally, so routes are confirmed with local guides.',
  },
  {
    id: 'canada-rockies',
    slug: 'banff-and-the-rockies',
    name: 'A slower week in the Rockies',
    destinationSlug: 'banff',
    shortDescription:
      'Alpine lakes, easy trail days, and a scenic drive through the Rockies.',
    fullDescription:
      'Take in Banff and the surrounding Rockies without trying to do it all. A well-placed base, reserved park access, and a few guided outings make room for the big views as well as quiet moments on the trail.',
    mainImage: {
      photoId: 'photo-1501785888041-af3ef285b470',
      alt: 'A mountain lake reflecting the surrounding alpine peaks',
    },
    gallery: [
      {
        photoId: 'photo-1464822759023-fed622ff2c3b',
        alt: 'Turquoise water beneath the Canadian Rocky Mountains',
      },
      {
        photoId: 'photo-1472396961693-142e6e269027',
        alt: 'A wild forested trail in a Canadian mountain landscape',
      },
    ],
    pricePerPerson: 3790,
    currency: 'USD',
    durationDays: 6,
    durationNights: 5,
    groupSize: { min: 2, max: 8 },
    experienceCategory: 'Mountain adventure',
    accommodation: {
      style: 'Mountain lodge',
      details:
        'Five nights in a locally operated lodge with breakfast and easy access to the townsite.',
    },
    includedServices: [
      'Five nights’ accommodation with breakfast',
      'Private airport transfer from Calgary',
      'Park shuttle reservations for planned lake visits',
      'One guided half-day nature walk',
      'Scenic transfer along the Icefields Parkway',
    ],
    excludedServices: [
      'Flights to Calgary',
      'Travel insurance and personal hiking equipment',
      'Meals and park activities not listed as included',
    ],
    itinerary: [
      {
        title: 'Arrive in Banff',
        description:
          'Transfer from Calgary and settle into your mountain lodge.',
      },
      {
        title: 'A local introduction',
        description:
          'Take a gentle guided walk around the townsite and nearby viewpoints.',
      },
      {
        title: 'Lake Louise',
        description:
          'Visit the lakeshore using a pre-arranged shuttle and enjoy an easy trail.',
      },
      {
        title: 'Icefields Parkway',
        description:
          'Travel the scenic route with stops for short walks and mountain views.',
      },
      {
        title: 'A day at your pace',
        description:
          'Choose a longer trail, hot springs, or a quiet afternoon in town.',
      },
      {
        title: 'Departure',
        description:
          'Enjoy breakfast and your arranged transfer back to Calgary.',
      },
    ],
    highlights: [
      'Reserved access to popular lakeside areas',
      'A local-led introduction to the mountain landscape',
      'A scenic day along the Icefields Parkway',
    ],
    availabilityDescription:
      'Summer departures run June to September; winter stays are available with seasonal itinerary changes.',
  },
]

export const packages = packageEntries.map((travelPackage) => {
  const destination = destinationBySlug.get(travelPackage.destinationSlug)

  if (!destination) {
    throw new Error(
      `Package "${travelPackage.slug}" references an unknown destination.`,
    )
  }

  return {
    ...travelPackage,
    destination,
    mainImage: {
      src: imageUrl(travelPackage.mainImage.photoId, 2200),
      alt: travelPackage.mainImage.alt,
    },
    gallery: travelPackage.gallery.map(({ photoId, alt }) => ({
      src: imageUrl(photoId),
      alt,
    })),
    itinerary: travelPackage.itinerary.map((day, index) => ({
      ...day,
      day: index + 1,
    })),
  }
})
