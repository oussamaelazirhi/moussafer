import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, SlidersHorizontal, Sparkles, ArrowRight } from 'lucide-react'
import MapCanvas from '../components/map/MapCanvas'
import Sheet from '../components/ui/Sheet'
import Button from '../components/ui/Button'
import RouteCard from '../components/transport/RouteCard'
import { getSortedTrips, formatPrice, type SortBy } from '../features/trips'
import type { TripMode } from '../types/transport'

type SearchState = { origin: string; destination: string; mode: TripMode; date: string }

function getSearch(): SearchState {
  try { return JSON.parse(sessionStorage.getItem('moussafer-search') || '') as SearchState }
  catch { return { origin: 'Maarif, Casablanca', destination: 'Aïn Diab, Casablanca', mode: 'city', date: 'Aujourd’hui' } }
}

export default function Results() {
  const navigate = useNavigate()
  const search = getSearch()
  const [sort, setSort] = useState<SortBy>('recommended')
  const trips = useMemo(() => getSortedTrips(search.mode, sort), [search.mode, sort])
  const [selected, setSelected] = useState(trips.find(t => t.tag === 'Recommandé')?.id || trips[0].id)
  const chosen = trips.find(t => t.id === selected) || trips[0]

  return <main className="map-stage results-stage">
    <MapCanvas origin={search.origin} destination={search.destination}/>
    <Sheet initialHeight={78} className="results-sheet">
      <div className="results-heading"><button className="back-button" onClick={() => navigate('/app')} aria-label="Retour"><ArrowLeft/></button><div><span className="eyebrow">VOTRE ITINÉRAIRE</span><h1>Options de trajet</h1></div></div>
      <div className="route-summary"><span>{search.origin}</span><i/><span>{search.destination}</span><small>{search.date} · {trips.length} options de démonstration</small></div>
      <div className="ai-banner"><span className="ai-icon"><Sparkles size={18}/></span><div><strong>Suggestion Moussafer</strong><p>Nous classons les options selon le prix, la durée et les correspondances.</p></div></div>
      <div className="sort-row"><span><SlidersHorizontal size={15}/> Trier par</span>{([{id:'recommended',label:'Meilleur'},{id:'price',label:'Prix'},{id:'duration',label:'Durée'}] as const).map(s => <button key={s.id} onClick={() => setSort(s.id)} className={sort === s.id ? 'sort-active' : ''}>{s.label}</button>)}</div>
      <div className="route-list">{trips.map(trip => <RouteCard key={trip.id} trip={trip} selected={selected === trip.id} onSelect={() => setSelected(trip.id)}/>)}</div>
      <div className="sticky-choice"><div><small>Votre sélection</small><strong>{chosen.title} · {formatPrice(chosen.price)}</strong></div><Button onClick={() => navigate('/app/ride/demo')}>Continuer <ArrowRight size={16}/></Button></div>
      <p className="simulation-note">Tarifs, durées et émissions estimés fictifs : aucune réservation réelle n’est effectuée.</p>
    </Sheet>
  </main>
}