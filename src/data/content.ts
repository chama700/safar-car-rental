export interface Destination {
  slug: string
  name: string
  arabic: string
  title: string
  kicker: string
  copy: string
  coords: string
  drive: string
  distance: string
  route: string
  vehicle: string
  image: string
  pos?: string
}

export const DESTINATIONS: Destination[] = [
  {
    slug: 'marrakech',
    name: 'Marrakech',
    arabic: 'مراكش',
    title: 'The Red City',
    kicker: 'Imperial city · High Atlas foothills',
    copy:
      'Rose-pink ramparts, the Koutoubia minaret against snow-capped peaks, and the theatre of Jemaa el-Fna at dusk. Begin in the palm groves, end on a rooftop in Mouassine.',
    coords: '31.6295° N — 7.9811° W',
    drive: '2 h 40 from Casablanca',
    distance: '240 km',
    route: 'A7 Autoroute du Sud',
    vehicle: 'range-rover-autobiography',
    image: 'photo-1597212618440-806262de4f6b',
    pos: '50% 60%',
  },
  {
    slug: 'casablanca',
    name: 'Casablanca',
    arabic: 'الدار البيضاء',
    title: 'The Atlantic Metropolis',
    kicker: 'Art deco boulevards · Ocean corniche',
    copy:
      'Morocco’s modern heart. Glide past art deco façades to the Hassan II Mosque at golden hour, then follow the Corniche to Aïn Diab for dinner by the waves.',
    coords: '33.5731° N — 7.5898° W',
    drive: 'Our flagship lounge',
    distance: 'CMN · 30 min',
    route: 'Boulevard de la Corniche',
    vehicle: 'mercedes-benz-s-class',
    image: 'photo-1758100407916-724c0197a532',
    pos: '50% 55%',
  },
  {
    slug: 'agadir',
    name: 'Agadir',
    arabic: 'أكادير',
    title: 'Where the Atlas Meets the Ocean',
    kicker: 'Surf coast · 300 days of sun',
    copy:
      'A ten-kilometre crescent of sand, argan forests and the surf breaks of Taghazout just up the coast. The N1 from Essaouira is one of Africa’s great ocean drives.',
    coords: '30.4278° N — 9.5981° W',
    drive: '3 h from Marrakech',
    distance: '250 km',
    route: 'A7 · N1 coastal road',
    vehicle: 'porsche-911-carrera-s',
    image: 'photo-1536868313473-7480e7c169f8',
    pos: '50% 50%',
  },
  {
    slug: 'tangier',
    name: 'Tangier',
    arabic: 'طنجة',
    title: 'Between Two Continents',
    kicker: 'Strait of Gibraltar · Literary legend',
    copy:
      'Where the Mediterranean meets the Atlantic and Europe is a silhouette across the strait. Drive out to Cap Spartel for sunset, then back to the kasbah for mint tea.',
    coords: '35.7595° N — 5.8340° W',
    drive: '2 h 30 from Rabat',
    distance: '250 km',
    route: 'A1 Autoroute Rabat–Tanger',
    vehicle: 'audi-rs6-avant',
    image: 'photo-1582919534700-acf2374f10d3',
    pos: '50% 55%',
  },
  {
    slug: 'chefchaouen',
    name: 'Chefchaouen',
    arabic: 'شفشاون',
    title: 'The Blue Pearl of the Rif',
    kicker: 'Rif mountains · Painted medina',
    copy:
      'A cascade of blue-washed houses folded into the Rif. The road from Tangier climbs through cork oaks and cedar — take it slowly, with the windows down.',
    coords: '35.1688° N — 5.2636° W',
    drive: '1 h 50 from Tangier',
    distance: '115 km',
    route: 'N2 Rif mountain road',
    vehicle: 'volkswagen-golf-8',
    image: 'photo-1569383746724-6f1b882b8f46',
    pos: '50% 50%',
  },
  {
    slug: 'merzouga',
    name: 'Merzouga',
    arabic: 'مرزوكة',
    title: 'The Golden Threshold of the Sahara',
    kicker: 'Erg Chebbi · 150 m dunes',
    copy:
      'Over the Tizi n’Tichka, through the Dadès and Todra gorges, and on to the dunes of Erg Chebbi glowing amber at sunrise. The road trip of a lifetime.',
    coords: '31.0802° N — 4.0134° W',
    drive: '9 h from Marrakech',
    distance: '560 km',
    route: 'N9 · Tizi n’Tichka · N10',
    vehicle: 'toyota-land-cruiser',
    image: 'photo-1704929879909-2a972afed576',
    pos: '50% 55%',
  },
]

export interface Service {
  slug: string
  title: string
  short: string
  copy: string
  price: string
  image: string
  pos?: string
  points: string[]
}

export const SERVICES: Service[] = [
  {
    slug: 'airport-pickup',
    title: 'Airport Pickup',
    short: 'Your car waiting at arrivals, engine cool, cabin chilled.',
    copy:
      'We track your flight and meet you inside the terminal with a name board. Your vehicle is parked steps from the exit — keys, paperwork and a bottle of water already inside.',
    price: 'From 300 MAD',
    image: 'photo-1616620419297-ccd651ad5888',
    pos: '50% 60%',
    points: ['All six international airports', 'Flight tracking & delay cover', 'Private aviation terminals (FBO)'],
  },
  {
    slug: 'hotel-delivery',
    title: 'Hotel Delivery',
    short: 'Delivered to your riad, villa or palace hotel — anywhere in the city.',
    copy:
      'Tell us where you are staying and when you would like to leave. A SAFAR concierge will hand over the car at the door and collect it when your journey ends.',
    price: 'From 250 MAD',
    image: 'photo-1705765278530-f0c3f363304e',
    pos: '50% 55%',
    points: ['Medina-edge handovers', 'Contactless option', 'Collection at any address'],
  },
  {
    slug: 'chauffeur',
    title: 'Chauffeur Service',
    short: 'Bilingual professional drivers for transfers, events and tours.',
    copy:
      'Our chauffeurs speak Arabic, French and English, know every short-cut through the medinas and carry the discretion of a five-star concierge.',
    price: 'From 1,200 MAD / day',
    image: 'photo-1565695411105-4885d57d8f4b',
    pos: '50% 60%',
    points: ['Arabic · French · English', 'Hourly or daily booking', 'Weddings & corporate events'],
  },
  {
    slug: 'long-term',
    title: 'Long-Term Rental',
    short: 'Monthly rates for residents, expatriates and extended stays.',
    copy:
      'From one month to one year, with maintenance, insurance and replacement vehicles included. Swap to a different car each season if you like.',
    price: 'Up to 25% off',
    image: 'photo-1553259714-d20fde477247',
    pos: '50% 60%',
    points: ['Maintenance & insurance included', 'Seasonal vehicle swaps', 'Single monthly invoice'],
  },
  {
    slug: 'business',
    title: 'Business Rentals',
    short: 'Corporate accounts, executive fleets and roadshow logistics.',
    copy:
      'A dedicated account manager, consolidated billing and priority availability for your teams and guests — from a single E-Class to a convoy of twenty.',
    price: 'Tailored pricing',
    image: 'photo-1571001437100-9d282569809b',
    pos: '50% 60%',
    points: ['Dedicated account manager', 'Monthly consolidated billing', 'Events & delegations'],
  },
  {
    slug: 'road-trips',
    title: 'Road Trip Packages',
    short: 'Curated itineraries from the Atlas to the Sahara, hotels included.',
    copy:
      'Our signature journeys pair the right vehicle with hand-picked kasbahs, desert camps and riads, an offline route book and 24/7 support along the way.',
    price: 'From 14,900 MAD',
    image: 'photo-1523996183508-aece4537a3b6',
    pos: '50% 60%',
    points: ['Sahara, Atlas & Atlantic routes', 'Hand-picked kasbahs & camps', 'Satellite support kit'],
  },
]

export interface Testimonial {
  quote: string
  name: string
  origin: string
  trip: string
  vehicle: string
  image: string
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'The G 63 was waiting at the riad door at seven sharp, spotless, with our playlist already on. We drove to Imlil and back and never once thought about logistics. That is what luxury actually feels like.',
    name: 'Camille Laurent',
    origin: 'Paris, France',
    trip: 'Marrakech · High Atlas',
    vehicle: 'Mercedes-AMG G 63',
    image: 'photo-1648413653819-7c0fd93e8e6a',
  },
  {
    quote:
      'I rent cars for our executive team every quarter. SAFAR is the only company in Casablanca that has never missed a pickup, and their invoices are as clean as their cars.',
    name: 'Youssef El Amrani',
    origin: 'Casablanca, Morocco',
    trip: 'Corporate account',
    vehicle: 'Mercedes-Benz E 300 e',
    image: 'photo-1662364518459-e79c3ad6935f',
  },
  {
    quote:
      'Five days, Marrakech to Merzouga and back through the gorges. The Land Cruiser was flawless, the route book was beautiful, and the desert camp they chose was the highlight of our year.',
    name: 'James & Olivia Whitmore',
    origin: 'London, United Kingdom',
    trip: 'Sahara Road Trip Package',
    vehicle: 'Toyota Land Cruiser 300',
    image: 'photo-1638835373951-3a67da7aaf8d',
  },
  {
    quote:
      'Driving the 911 down the coast from Essaouira to Agadir was pure joy. Handover at the airport took four minutes. I have already booked the GT3 for next spring.',
    name: 'Marco Bellini',
    origin: 'Milan, Italy',
    trip: 'Atlantic coast',
    vehicle: 'Porsche 911 Carrera S',
    image: 'photo-1633348572662-1cf11058426e',
  },
  {
    quote:
      'Our wedding guests were collected from three different airports in matching S-Classes. Not a single delay. The chauffeurs were gracious, discreet and genuinely kind.',
    name: 'Lina Haddad',
    origin: 'Dubai, UAE',
    trip: 'Wedding in Fes',
    vehicle: 'Chauffeur service',
    image: 'photo-1565695411105-4885d57d8f4b',
  },
]

export const ADVANTAGES = [
  {
    key: 'selection',
    title: 'Premium Vehicle Selection',
    copy: 'Seventeen hand-picked automobiles under three years old, from the Duster 4x4 to the 911 GT3 — each detailed and inspected before every rental.',
  },
  {
    key: 'pricing',
    title: 'Transparent Pricing',
    copy: 'All-inclusive daily rates with insurance and VAT. The price you see is the price you pay — no counter surprises, no hidden fuel charges.',
  },
  {
    key: 'assistance',
    title: '24/7 Customer Assistance',
    copy: 'A real concierge on WhatsApp, day or night, in Arabic, French or English. Roadside assistance anywhere in the kingdom within the hour.',
  },
  {
    key: 'delivery',
    title: 'Delivery Across Morocco',
    copy: 'Six cities, six airports and any hotel, riad or villa in between. We bring the car to you and collect it wherever your journey ends.',
  },
  {
    key: 'flexible',
    title: 'Flexible Booking',
    copy: 'Free cancellation up to 48 hours before pickup, easy date changes and one-way rentals between any two SAFAR cities.',
  },
  {
    key: 'experience',
    title: 'Exceptional Experience',
    copy: 'Curated playlists, chilled water, route books and local recommendations. The small details that turn a rental into a memory.',
  },
] as const

export const STATS = [
  { value: 17, suffix: '', label: 'Hand-picked automobiles' },
  { value: 6, suffix: '', label: 'Cities & airports' },
  { value: 12, suffix: 'k+', label: 'Journeys delivered' },
  { value: 4.9, suffix: '/5', label: 'Average guest rating', decimals: 1 },
]
