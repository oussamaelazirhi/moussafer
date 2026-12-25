import { ArrowRight, BusFront, CarFront, TrainFront, Bike, Users, Clock3, Leaf, Footprints } from 'lucide-react'
import type { TripOption } from '../../types/transport'
import { formatDuration, formatPrice } from '../../features/trips'

const icons = { taxi: CarFront, vtc: CarFront, bus: BusFront, tram: TrainFront, train: TrainFront, carpool: Users, bike: Bike }
type Props = { trip: TripOption; selected: boolean; onSelect: () => void }

export default function RouteCard({ trip, selected, onSelect }: Props) {
  const Icon = icons[trip.kind] || Footprints
  return <button type="button" onClick={onSelect} className={`route-card ${selected ? 'selected' : ''}`}>
    <div className="route-card-top">
      <span className={`transport-icon mode-${trip.kind}`}><Icon size={20}/></span>
      <span className="route-title-wrap"><strong>{trip.title}</strong><small>{trip.subtitle}</small></span>
      {trip.tag && <span className={`route-tag ${trip.tag === 'Recommandé' || trip.tag === 'Meilleur équilibre' ? 'tag-recommended' : ''}`}>{trip.tag}</span>}
    </div>
    <div className="route-metrics">
      <div><strong>{formatPrice(trip.price)}</strong><small>Prix estimé</small></div>
      <div><strong>{formatDuration(trip.duration)}</strong><small><Clock3 size={12}/> Durée</small></div>
      <div><strong>{trip.co2} kg</strong><small><Leaf size={12}/> CO₂ estimé</small></div>
    </div>
    <p className="route-description">{trip.description}</p>
    <span className="route-select">{selected ? 'Sélectionné' : 'Voir ce trajet'} <ArrowRight size={15}/></span>
  </button>
}