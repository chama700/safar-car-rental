export type CityId = 'casablanca' | 'marrakech' | 'rabat' | 'tangier' | 'agadir' | 'fes'

export interface City {
  id: CityId
  name: string
  airport: { code: string; name: string }
  showroom: string
  phone: string
  hours: string
}

export const CITIES: City[] = [
  {
    id: 'casablanca',
    name: 'Casablanca',
    airport: { code: 'CMN', name: 'Mohammed V International' },
    showroom: 'Boulevard de la Corniche, Aïn Diab',
    phone: '+212 5 20 00 01 10',
    hours: 'Open 24/7',
  },
  {
    id: 'marrakech',
    name: 'Marrakech',
    airport: { code: 'RAK', name: 'Marrakech Menara' },
    showroom: 'Avenue Mohammed VI, Hivernage',
    phone: '+212 5 20 00 02 20',
    hours: 'Open 24/7',
  },
  {
    id: 'rabat',
    name: 'Rabat',
    airport: { code: 'RBA', name: 'Rabat–Salé' },
    showroom: 'Avenue Mohammed VI, Souissi',
    phone: '+212 5 20 00 03 30',
    hours: '07:00 – 23:00',
  },
  {
    id: 'tangier',
    name: 'Tangier',
    airport: { code: 'TNG', name: 'Tangier Ibn Battouta' },
    showroom: 'Marina Bay, Port de Tanger Ville',
    phone: '+212 5 20 00 04 40',
    hours: '07:00 – 23:00',
  },
  {
    id: 'agadir',
    name: 'Agadir',
    airport: { code: 'AGA', name: 'Agadir Al Massira' },
    showroom: 'Boulevard du 20 Août, Front de Mer',
    phone: '+212 5 20 00 05 50',
    hours: '07:00 – 23:00',
  },
  {
    id: 'fes',
    name: 'Fes',
    airport: { code: 'FEZ', name: 'Fès–Saïss' },
    showroom: 'Avenue Hassan II, Ville Nouvelle',
    phone: '+212 5 20 00 06 60',
    hours: '08:00 – 22:00',
  },
]

export interface Location {
  id: string
  city: CityId
  label: string
  short: string
  type: 'airport' | 'showroom' | 'delivery'
}

export const LOCATIONS: Location[] = CITIES.flatMap((c) => [
  {
    id: `${c.id}-airport`,
    city: c.id,
    label: `${c.name} — ${c.airport.name} (${c.airport.code})`,
    short: `${c.name} · ${c.airport.code}`,
    type: 'airport' as const,
  },
  {
    id: `${c.id}-city`,
    city: c.id,
    label: `${c.name} — SAFAR Lounge, ${c.showroom.split(',')[1]?.trim() ?? 'City'}`,
    short: `${c.name} · Lounge`,
    type: 'showroom' as const,
  },
  {
    id: `${c.id}-hotel`,
    city: c.id,
    label: `${c.name} — Hotel, riad or villa delivery`,
    short: `${c.name} · Delivery`,
    type: 'delivery' as const,
  },
])

export const locationById = (id: string | null | undefined) => LOCATIONS.find((l) => l.id === id)
export const cityById = (id: string | null | undefined) => CITIES.find((c) => c.id === id)
