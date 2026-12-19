function imageUrl(photoId, width = 1400) {
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=85`
}

function createDestination({
  mainImage,
  gallery,
  ...destination
}) {
  return {
    ...destination,
    mainImage: {
      src: imageUrl(mainImage.photoId, 2200),
      alt: mainImage.alt,
    },
    gallery: gallery.map(({ photoId, alt }) => ({
      src: imageUrl(photoId),
      alt,
    })),
  }
}

export const destinations = [
  createDestination({
    id: 'asia-kyoto',
    slug: 'kyoto',
    name: 'Kyoto',
    country: 'Japan',
    region: 'Asia',
    description: 'Quiet lanes, cedar temples, and the art of slowing down.',
    fullDescription:
      'Kyoto rewards the unhurried. Beyond its celebrated temples, you will find neighborhood shrines tucked between wooden machiya, tea counters that have welcomed guests for generations, and riverside paths that invite you to simply follow the light. We make room for the icons and the quieter corners in between.',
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
    categories: ['Culture & heritage', 'Food & wine', 'City escapes'],
    bestSeason: 'March–May and October–November',
    recommendedDuration: '4–6 days',
    highlights: [
      {
        name: 'Fushimi Inari at first light',
        description:
          'Walk beneath the vermilion gates before the day gathers pace.',
      },
      {
        name: 'Higashiyama lanes',
        description:
          'Explore old merchant streets, small galleries, and neighborhood temples.',
      },
      {
        name: 'A tea moment in Gion',
        description:
          'Meet a local host and learn the thoughtful rituals behind Japanese tea.',
      },
    ],
    travelTips: [
      'Start temple visits early, then leave the afternoon open for wandering.',
      'Carry some cash for small eateries and neighborhood shops.',
      'Kyoto buses can be busy; local trains and walking are often more relaxed.',
    ],
  }),
  createDestination({
    id: 'europe-amalfi-coast',
    slug: 'amalfi-coast',
    name: 'Amalfi Coast',
    country: 'Italy',
    region: 'Europe',
    description: 'Sea-salted afternoons along the southern Italian coast.',
    fullDescription:
      'The Amalfi Coast is a beautiful study in contrasts: cliffside villages above a deep blue sea, grand views reached by narrow roads, and long lunches that stretch into the afternoon. Stay a little longer than you think you should, and use the ferries and footpaths to discover the coast at a more human pace.',
    mainImage: {
      photoId: 'photo-1533105079780-92b9be482077',
      alt: 'Colorful coastal buildings overlooking the Mediterranean Sea',
    },
    gallery: [
      {
        photoId: 'photo-1516483638261-f4dbaf036963',
        alt: 'Pastel houses gathered above the Italian coastline',
      },
      {
        photoId: 'photo-1533587851505-d119e13fa0d7',
        alt: 'A Mediterranean harbor lined with sunlit buildings',
      },
    ],
    categories: ['Coast & island', 'Food & wine', 'Culture & heritage'],
    bestSeason: 'April–June and September–October',
    recommendedDuration: '5–7 days',
    highlights: [
      {
        name: 'Path of the Gods',
        description:
          'Follow an ancient trail high above the sea for far-reaching coastal views.',
      },
      {
        name: 'Ravello gardens',
        description:
          'Take in Villa Cimbrone and Villa Rufolo, with terraces above the water.',
      },
      {
        name: 'A day by ferry',
        description:
          'See Positano, Amalfi, and smaller harbors from the water.',
      },
    ],
    travelTips: [
      'Choose a base and explore by ferry where possible; coastal roads are winding.',
      'Pack comfortable shoes for steep lanes and old stone steps.',
      'In peak summer, reserve popular restaurants and boat trips ahead.',
    ],
  }),
  createDestination({
    id: 'africa-marrakech',
    slug: 'marrakech',
    name: 'Marrakech',
    country: 'Morocco',
    region: 'Africa',
    description: 'A sensory journey through gardens, souks, and riads.',
    fullDescription:
      'Marrakech is best experienced in layers. Step from the hum of the medina into the calm of a courtyard riad, spend a morning with a craftsperson, and let the scent of orange blossom lead you toward a garden. The city is vivid and generous when you give yourself time to look closer.',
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
    categories: ['Culture & heritage', 'Food & wine', 'City escapes'],
    bestSeason: 'March–May and September–November',
    recommendedDuration: '3–5 days',
    highlights: [
      {
        name: 'The medina and its souks',
        description:
          'Explore by neighborhood, meeting makers and finding small workshops.',
      },
      {
        name: 'Bahia Palace',
        description:
          'Discover the tiled courtyards and intricate craftsmanship of a 19th-century palace.',
      },
      {
        name: 'Jardin Majorelle',
        description:
          'Find a quieter rhythm among the garden paths and cobalt-blue walls.',
      },
    ],
    travelTips: [
      'Agree on a price before taking a taxi and carry small notes for purchases.',
      'Dress comfortably and respectfully, especially when visiting religious sites.',
      'A licensed local guide can make the medina easier to navigate.',
    ],
  }),
  createDestination({
    id: 'south-america-patagonia',
    slug: 'patagonia',
    name: 'Patagonia',
    country: 'Argentina & Chile',
    region: 'South America',
    description: 'Wide-open trails beneath the drama of the Andes.',
    fullDescription:
      'Patagonia is a place to let the weather set the pace. Granite peaks, turquoise lakes, and long horizons reward travelers who build flexibility into their plans. Choose a comfortable base, walk with a local guide, and leave time for the moments when the clouds part and the mountains come into view.',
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
    categories: ['Nature & adventure', 'Wildlife & safari'],
    bestSeason: 'November–March',
    recommendedDuration: '8–12 days',
    highlights: [
      {
        name: 'Los Glaciares National Park',
        description:
          'Walk among glacial lakes and the striking peaks around El Chaltén.',
      },
      {
        name: 'Torres del Paine',
        description:
          'Take in granite towers, open steppe, and vivid glacial water.',
      },
      {
        name: 'Perito Moreno Glacier',
        description:
          'Watch an immense field of ice from the park’s accessible viewpoints.',
      },
    ],
    travelTips: [
      'Pack layers and a waterproof shell; conditions can change quickly.',
      'Add buffer days to your itinerary in case of wind or weather.',
      'Book park transport and well-located stays early in the summer season.',
    ],
  }),
  createDestination({
    id: 'asia-bali',
    slug: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    region: 'Asia',
    description: 'Green rice terraces and island days with room to breathe.',
    fullDescription:
      'Bali offers more than one kind of island day. Inland, small lanes lead through rice terraces and family compounds; along the coast, the rhythm turns toward early surf, sea air, and long sunsets. A thoughtful stay combines a few favorite places with enough time to settle in.',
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
    categories: ['Coast & island', 'Nature & adventure', 'Wellness & slow travel'],
    bestSeason: 'April–October',
    recommendedDuration: '7–10 days',
    highlights: [
      {
        name: 'Ubud and its surrounds',
        description:
          'Spend time among galleries, small farms, and village temples.',
      },
      {
        name: 'Jatiluwih rice terraces',
        description:
          'Walk through a UNESCO-listed landscape shaped by traditional irrigation.',
      },
      {
        name: 'Sunset on the Bukit',
        description:
          'Find a quiet cliffside viewpoint as the light fades over the Indian Ocean.',
      },
    ],
    travelTips: [
      'Use a local driver for longer island journeys and allow generous travel time.',
      'Bring a light layer for temple visits and follow local guidance at ceremonies.',
      'Choose fewer bases to spend less of your trip in traffic.',
    ],
  }),
  createDestination({
    id: 'europe-lisbon',
    slug: 'lisbon',
    name: 'Lisbon',
    country: 'Portugal',
    region: 'Europe',
    description: 'Sunlit streets, tiled facades, and evenings by the Tagus.',
    fullDescription:
      'Lisbon is a city of hilltop views and small daily rituals. Follow the tram lines through historic neighborhoods, pause for a pastel de nata, and make an evening of the riverfront. The best days balance a little planning with time to wander wherever the light leads.',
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
    categories: ['City escapes', 'Culture & heritage', 'Food & wine'],
    bestSeason: 'March–June and September–October',
    recommendedDuration: '3–5 days',
    highlights: [
      {
        name: 'Alfama on foot',
        description:
          'Wander through steep lanes, tiled facades, and small neighborhood squares.',
      },
      {
        name: 'Belém by the river',
        description:
          'Visit the riverside monuments and enjoy a classic custard tart nearby.',
      },
      {
        name: 'A sunset miradouro',
        description:
          'Share the city view from one of Lisbon’s many hilltop terraces.',
      },
    ],
    travelTips: [
      'Wear shoes with grip for polished cobblestones and steep streets.',
      'Use the metro or tram for longer climbs and explore the center on foot.',
      'Reserve sought-after restaurants, especially on weekend evenings.',
    ],
  }),
  createDestination({
    id: 'africa-serengeti',
    slug: 'serengeti',
    name: 'Serengeti',
    country: 'Tanzania',
    region: 'Africa',
    description: 'Open plains, ancient rhythms, and wildlife in the wild.',
    fullDescription:
      'The Serengeti is a landscape best approached with patience and care. Each day brings a different light across the grasslands, and the wildlife moves on its own schedule. Stay with experienced local guides, keep a respectful distance, and let the quieter hours become part of the experience.',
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
    categories: ['Wildlife & safari', 'Nature & adventure'],
    bestSeason: 'June–October for dry-season viewing',
    recommendedDuration: '5–8 days',
    highlights: [
      {
        name: 'The central Seronera plains',
        description:
          'Explore a rich wildlife area with guides who understand its seasonal patterns.',
      },
      {
        name: 'The great migration',
        description:
          'Follow the herds’ changing routes with flexible, locally informed planning.',
      },
      {
        name: 'A sunrise in the bush',
        description:
          'Experience the landscape waking up during an early guided drive.',
      },
    ],
    travelTips: [
      'Choose an operator committed to wildlife distance and park guidelines.',
      'Bring neutral layers for cool mornings and warm afternoons.',
      'Migration timing varies each year; plan with a specialist rather than a fixed date.',
    ],
  }),
  createDestination({
    id: 'north-america-banff',
    slug: 'banff',
    name: 'Banff',
    country: 'Canada',
    region: 'North America',
    description: 'Alpine lakes, pine-scented trails, and mountain air.',
    fullDescription:
      'In Banff, the mountains are always close. Spend the day beside glacial lakes, take a quieter trail with a local guide, and return to town for a warm meal. With a little planning around park access, you can enjoy the iconic views while finding room for slower discoveries.',
    mainImage: {
      photoId: 'photo-1501785888041-af3ef285b470',
      alt: 'Turquoise alpine lake beneath the Canadian Rocky Mountains',
    },
    gallery: [
      {
        photoId: 'photo-1501785888041-af3ef285b470',
        alt: 'A mountain lake reflecting the surrounding alpine peaks',
      },
      {
        photoId: 'photo-1472396961693-142e6e269027',
        alt: 'A wild forested trail in a Canadian mountain landscape',
      },
    ],
    categories: ['Nature & adventure', 'Wildlife & safari'],
    bestSeason: 'June–September and December–March',
    recommendedDuration: '4–6 days',
    highlights: [
      {
        name: 'Lake Louise',
        description:
          'See the famous turquoise water and explore trails beyond the shoreline.',
      },
      {
        name: 'Icefields Parkway',
        description:
          'Travel one of the world’s great mountain roads, with time for short walks.',
      },
      {
        name: 'Banff townsite',
        description:
          'Balance outdoor days with local galleries, cafés, and hot springs.',
      },
    ],
    travelTips: [
      'Reserve park shuttles in advance during the busy summer months.',
      'Carry bear-aware essentials and follow posted wildlife guidance.',
      'Weather changes quickly in the mountains; pack a warm outer layer year-round.',
    ],
  }),
  createDestination({
    id: 'north-america-new-york',
    slug: 'new-york',
    name: 'New York City',
    country: 'United States',
    region: 'North America',
    description: 'Neighborhood energy, world-class culture, and late-night bites.',
    fullDescription:
      'New York is not one place but a collection of neighborhoods, each with its own pace. Pair a few essential museums and skyline views with time to eat, browse, and simply watch the city move. A well-chosen base makes it easy to explore by subway and on foot.',
    mainImage: {
      photoId: 'photo-1485738422979-f5c462d49f74',
      alt: 'New York City skyline rising above the East River',
    },
    gallery: [
      {
        photoId: 'photo-1496588152823-86ff7695e68f',
        alt: 'A lively New York street framed by historic city buildings',
      },
      {
        photoId: 'photo-1518391846015-55a9cc003b25',
        alt: 'The Manhattan skyline glowing at dusk',
      },
    ],
    categories: ['City escapes', 'Culture & heritage', 'Food & wine'],
    bestSeason: 'April–June and September–October',
    recommendedDuration: '4–7 days',
    highlights: [
      {
        name: 'The Metropolitan Museum of Art',
        description:
          'Spend a morning with collections spanning thousands of years and cultures.',
      },
      {
        name: 'Brooklyn Bridge and the waterfront',
        description:
          'Walk across the bridge and take in the skyline from the river’s edge.',
      },
      {
        name: 'Neighborhood food crawl',
        description:
          'Taste the city through its independent bakeries, markets, and family-run spots.',
      },
    ],
    travelTips: [
      'Use the subway for longer trips and comfortable shoes for neighborhood walks.',
      'Book timed-entry tickets for major museums and popular attractions.',
      'Plan one or two neighborhoods per day instead of crossing the city repeatedly.',
    ],
  }),
  createDestination({
    id: 'oceania-queenstown',
    slug: 'queenstown',
    name: 'Queenstown',
    country: 'New Zealand',
    region: 'Oceania',
    description: 'Lake Wakatipu and alpine scenery made for the outdoors.',
    fullDescription:
      'Queenstown brings the Southern Alps right to the water’s edge. It is an easy base for day walks, quiet lake crossings, and vineyards in nearby Central Otago. Choose the adventures that suit you, and leave a little space to enjoy the scenery without a schedule.',
    mainImage: {
      photoId: 'photo-1507699622108-4be3abd695ad',
      alt: 'Lake Wakatipu and the mountains surrounding Queenstown',
    },
    gallery: [
      {
        photoId: 'photo-1501785888041-af3ef285b470',
        alt: 'A peaceful alpine lake beneath a broad mountain range',
      },
      {
        photoId: 'photo-1470770841072-f978cf4d019e',
        alt: 'A still mountain lake in the last light of day',
      },
    ],
    categories: ['Nature & adventure', 'Wellness & slow travel'],
    bestSeason: 'December–February and June–August',
    recommendedDuration: '4–6 days',
    highlights: [
      {
        name: 'Lake Wakatipu',
        description:
          'Take in the lake by foot, boat, or a relaxed lakeside afternoon.',
      },
      {
        name: 'Glenorchy and Paradise',
        description:
          'Follow a scenic road toward quieter trails and dramatic mountain views.',
      },
      {
        name: 'Central Otago wine country',
        description:
          'Visit small wineries and taste pinot noir among the region’s open landscapes.',
      },
    ],
    travelTips: [
      'New Zealand seasons are opposite to the Northern Hemisphere; check dates carefully.',
      'Reserve popular walks, activities, and accommodation in peak periods.',
      'Pack a windproof layer even for clear days beside the lake.',
    ],
  }),
  createDestination({
    id: 'europe-santorini',
    slug: 'santorini',
    name: 'Santorini',
    country: 'Greece',
    region: 'Europe',
    description: 'Caldera views, volcanic shores, and island evenings.',
    fullDescription:
      'Santorini’s beauty is unmistakable, but there is more to the island than its famous sunset. Explore the quieter villages, walk a section of the caldera path, and discover volcanic beaches and family-run wineries. A stay outside the busiest center offers a gentler view of island life.',
    mainImage: {
      photoId: 'photo-1613395877344-13d4a8e0d49e',
      alt: 'Whitewashed Santorini buildings above the Aegean Sea',
    },
    gallery: [
      {
        photoId: 'photo-1533105079780-92b9be482077',
        alt: 'A Greek island coastline above clear blue water',
      },
      {
        photoId: 'photo-1516483638261-f4dbaf036963',
        alt: 'Colorful homes clustered on a Mediterranean hillside',
      },
    ],
    categories: ['Coast & island', 'Culture & heritage'],
    bestSeason: 'April–June and September–October',
    recommendedDuration: '3–5 days',
    highlights: [
      {
        name: 'The caldera path',
        description:
          'Walk between Fira and Oia for layered views across the volcanic rim.',
      },
      {
        name: 'Akrotiri',
        description:
          'Explore the remarkably preserved remains of a Bronze Age settlement.',
      },
      {
        name: 'A volcanic wine tasting',
        description:
          'Meet local producers and learn how the island’s ash-rich soil shapes its wines.',
      },
    ],
    travelTips: [
      'Visit popular viewpoints early or later in the day to avoid peak crowds.',
      'Choose a hotel with straightforward transport links if you are not renting a car.',
      'The island is hilly; allow extra time for walks between villages.',
    ],
  }),
  createDestination({
    id: 'south-america-machu-picchu',
    slug: 'machu-picchu',
    name: 'Machu Picchu',
    country: 'Peru',
    region: 'South America',
    description: 'Ancient stonework set high among the Andean clouds.',
    fullDescription:
      'Machu Picchu is an extraordinary place to experience with care and context. Follow the stone paths with a knowledgeable local guide, learn how the citadel fits into the wider Sacred Valley, and give yourself time to adjust to the altitude. Thoughtful planning helps make the journey as memorable as the view.',
    mainImage: {
      photoId: 'photo-1526392060635-9d6019884377',
      alt: 'The Inca citadel of Machu Picchu set against green Andean peaks',
    },
    gallery: [
      {
        photoId: 'photo-1464822759023-fed622ff2c3b',
        alt: 'High Andean mountain peaks rising above a wilderness valley',
      },
      {
        photoId: 'photo-1501785888041-af3ef285b470',
        alt: 'A quiet mountain lake in the Peruvian Andes',
      },
    ],
    categories: ['Culture & heritage', 'Nature & adventure'],
    bestSeason: 'May–September',
    recommendedDuration: '3–5 days',
    highlights: [
      {
        name: 'Machu Picchu citadel',
        description:
          'Explore the terraces, temples, and stonework with a local guide.',
      },
      {
        name: 'The Sacred Valley',
        description:
          'Visit traditional communities and archaeological sites along the Urubamba River.',
      },
      {
        name: 'A considered trail walk',
        description:
          'Choose a guided route through the Andean landscape that suits your time and pace.',
      },
    ],
    travelTips: [
      'Spend time acclimatizing in Cusco or the Sacred Valley before higher-altitude walks.',
      'Timed entry tickets can sell out; book official passes well ahead.',
      'Choose licensed local guides and responsible trekking operators.',
    ],
  }),
]

export const destinationRegions = [
  ...new Set(destinations.map((destination) => destination.region)),
].sort()

export const destinationCategories = [
  ...new Set(destinations.flatMap((destination) => destination.categories)),
].sort()
