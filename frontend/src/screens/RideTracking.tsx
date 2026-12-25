import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Phone, MessageCircle, Share2, Star, CarFront, ShieldCheck } from 'lucide-react'
import MapCanvas from '../components/map/MapCanvas'
import Sheet from '../components/ui/Sheet'
import Button from '../components/ui/Button'

export default function RideTracking() {
  const navigate = useNavigate()
  return <main className="map-stage tracking-stage">
    <MapCanvas origin="Position du chauffeur" destination="Votre destination"/>
    <button className="tracking-back" onClick={() => navigate('/app/search')}><ArrowLeft size={18}/> Retour</button>
    <div className="driver-map-label"><CarFront size={17}/> Chauffeur · simulation</div>
    <Sheet initialHeight={42} className="tracking-sheet">
      <span className="eyebrow">SUIVI DE COURSE · DÉMONSTRATION</span>
      <div className="eta-block"><div><small>Arrivée estimée</small><h1>12 min</h1></div><span className="status-pill"><span className="live-dot"/> Chauffeur en route</span></div>
      <div className="driver-card"><div className="driver-avatar">Y</div><div className="driver-info"><strong>Youssef El Amrani</strong><small><CarFront size={13}/> Dacia Logan · véhicule fictif</small></div><div className="driver-rating"><Star size={14} fill="currentColor"/> 4.9</div></div>
      <div className="tracking-actions"><button><Phone size={18}/>Appeler</button><button><MessageCircle size={18}/>Message</button><button><Share2 size={18}/>Partager</button></div>
      <div className="safety-note"><ShieldCheck size={17}/> Les informations chauffeur et le suivi GPS sont simulés. Aucune course réelle n’est active.</div>
      <Button variant="secondary" className="cancel-ride" onClick={() => navigate('/app')}>Quitter la démonstration</Button>
    </Sheet>
  </main>
}