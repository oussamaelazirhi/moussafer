import type { TripOption, TripMode } from '../types/transport'

export const mockTrips: Record<TripMode, TripOption[]> = {
  city: [
    {
      id: 'city-1',
      title: 'Petit taxi',
      subtitle: 'Trajet direct en ville',
      kind: 'taxi',
      price: 35,
      duration: 24,
      co2: 2.1,
      transfers: 0,
      tag: 'Le plus rapide',
      description: 'Trajet direct. Tarif indicatif de démonstration.',
    },
    {
      id: 'city-2',
      title: 'Bus + Tramway',
      subtitle: 'Transport public',
      kind: 'bus',
      price: 8,
      duration: 42,
      co2: 0.4,
      transfers: 1,
      tag: 'Le plus économique',
      description: 'Option économique avec une correspondance.',
    },
    {
      id: 'city-3',
      title: 'Covoiturage',
      subtitle: 'Trajet partagé',
      kind: 'carpool',
      price: 18,
      duration: 30,
      co2: 0.9,
      transfers: 0,
      tag: 'Recommandé',
      description: 'Partage des frais entre passagers.',
    },
    {
      id: 'city-4',
      title: 'VTC',
      subtitle: 'Voiture avec chauffeur',
      kind: 'vtc',
      price: 48,
      duration: 22,
      co2: 2.4,
      transfers: 0,
      description: 'Trajet privé direct.',
    },
  ],
  intercity: [
    {
      id: 'inter-1',
      title: 'Train + Taxi',
      subtitle: 'Transport combiné',
      kind: 'train',
      price: 85,
      duration: 95,
      co2: 1.8,
      transfers: 1,
      tag: 'Meilleur équilibre',
      description: 'Train puis taxi jusqu’à destination.',
    },
    {
      id: 'inter-2',
      title: 'Autocar',
      subtitle: 'Liaison interurbaine',
      kind: 'bus',
      price: 55,
      duration: 145,
      co2: 1.1,
      transfers: 0,
      tag: 'Le plus économique',
      description: 'Solution économique. Départs non vérifiés.',
    },
    {
      id: 'inter-3',
      title: 'Covoiturage',
      subtitle: 'Trajet partagé entre villes',
      kind: 'carpool',
      price: 65,
      duration: 110,
      co2: 1.3,
      transfers: 0,
      tag: 'Recommandé',
      description: 'Partage des frais avec un conducteur.',
    },
    {
      id: 'inter-4',
      title: 'VTC',
      subtitle: 'Trajet privé direct',
      kind: 'vtc',
      price: 420,
      duration: 80,
      co2: 8.4,
      transfers: 0,
      tag: 'Le plus rapide',
      description: 'Trajet privé direct. Tarif indicatif.',
    },
  ],
}

export type SortBy = 'recommended' | 'price' | 'duration'

export function getSortedTrips(mode: TripMode, sort: SortBy): TripOption[] {
  const trips = [...mockTrips[mode]]

  if (sort === 'price') {
    return trips.sort((a, b) => a.price - b.price)
  }

  if (sort === 'duration') {
    return trips.sort((a, b) => a.duration - b.duration)
  }

  return trips.sort((a, b) => score(a) - score(b))
}

function score(trip: TripOption): number {
  return trip.price * 0.45 + trip.duration * 0.4 + trip.co2 * 8 + trip.transfers * 5
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`

  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60

  return rest ? `${hours} h ${rest} min` : `${hours} h`
}

export function formatPrice(price: number): string {
  return `${price} DH`
}
