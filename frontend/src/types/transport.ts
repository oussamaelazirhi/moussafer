export type TripMode = 'city' | 'intercity'
export type TransportKind = 'taxi' | 'vtc' | 'bus' | 'tram' | 'carpool' | 'train' | 'bike'

export interface TripOption {
  id: string
  title: string
  subtitle: string
  kind: TransportKind
  price: number
  duration: number
  co2: number
  transfers: number
  tag?: string
  description: string
}