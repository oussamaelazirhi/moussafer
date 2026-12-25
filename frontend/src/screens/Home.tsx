
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  MapPin,
  Navigation,
  ArrowUpDown,
  Clock3,
  Search,
  X,
  LocateFixed,
} from 'lucide-react'

import MapCanvas from '../components/map/MapCanvas'
import Sheet from '../components/ui/Sheet'
import Button from '../components/ui/Button'
import type { TripMode } from '../types/transport'

type Coordinates = {
  lat: number
  lon: number
}

export default function Home() {
  const navigate = useNavigate()

  const [mode, setMode] = useState<TripMode>('city')
  const [origin, setOrigin] = useState('')
  const [destination, setDestination] = useState('')
  const [originCoords, setOriginCoords] = useState<Coordinates | null>(null)
  const [date, setDate] = useState('Aujourd’hui')
  const [gpsLoading, setGpsLoading] = useState(false)
  const [gpsMessage, setGpsMessage] = useState('')

  async function useMyLocation() {
    if (!navigator.geolocation) {
      setGpsMessage('La géolocalisation n’est pas prise en charge.')
      return
    }

    setGpsLoading(true)
    setGpsMessage('Localisation en cours...')

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const coords = {
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        }

        setOriginCoords(coords)

        try {
          const params = new URLSearchParams({
            lat: String(coords.lat),
            lon: String(coords.lon),
            format: 'jsonv2',
          })

          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?${params}`
          )

          if (!response.ok) throw new Error('Reverse geocoding indisponible')

          const data = await response.json()

          setOrigin(
            data.name ||
            data.address?.suburb ||
            data.address?.neighbourhood ||
            data.display_name ||
            `${coords.lat.toFixed(5)}, ${coords.lon.toFixed(5)}`
          )

          setGpsMessage('Position actuelle détectée.')
        } catch {
          setOrigin(`${coords.lat.toFixed(5)}, ${coords.lon.toFixed(5)}`)
          setGpsMessage('Coordonnées GPS récupérées.')
        } finally {
          setGpsLoading(false)
        }
      },
      (error) => {
        const messages: Record<number, string> = {
          1: 'Autorisez la localisation dans votre navigateur.',
          2: 'Position impossible à déterminer.',
          3: 'La demande de localisation a expiré.',
        }

        setGpsMessage(messages[error.code] || 'Erreur de géolocalisation.')
        setGpsLoading(false)
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 30000,
      }
    )
  }

  function search() {
    if (!origin.trim() || !destination.trim()) return

    sessionStorage.setItem(
      'moussafer-search',
      JSON.stringify({
        origin,
        destination,
        mode,
        date,
        originCoords,
      })
    )

    navigate('/app/search')
  }

  function swap() {
    const previousOrigin = origin
    setOrigin(destination)
    setDestination(previousOrigin)
    setOriginCoords(null)
  }

  return (
    <main className="map-stage">
      <MapCanvas origin={origin} destination={destination} />

      <div className="city-status">
        <span className="live-dot" />
        Casablanca · carte interactive
      </div>

      <Sheet initialHeight={55} className="home-sheet">
        <div className="sheet-heading">
          <span className="eyebrow">VOTRE PROCHAIN DÉPLACEMENT</span>
          <h1>Où allez-vous ?</h1>
          <p>Choisissez votre départ et votre destination.</p>
        </div>

        <div className="mode-toggle">
          <button
            className={mode === 'city' ? 'mode-active' : ''}
            onClick={() => setMode('city')}
          >
            En ville
          </button>
          <button
            className={mode === 'intercity' ? 'mode-active' : ''}
            onClick={() => setMode('intercity')}
          >
            Entre villes
          </button>
        </div>

        <div className="search-fields">
          <label className="search-input">
            <MapPin className="origin-color" size={19} />

            <input
              aria-label="Lieu de départ"
              value={origin}
              onChange={(e) => {
                setOrigin(e.target.value)
                setOriginCoords(null)
                setGpsMessage('')
              }}
              placeholder="Lieu de départ"
            />

            {origin && (
              <button
                onClick={() => {
                  setOrigin('')
                  setOriginCoords(null)
                }}
                aria-label="Effacer le départ"
              >
                <X size={15} />
              </button>
            )}
          </label>

          <button
            className="swap-button"
            onClick={swap}
            aria-label="Inverser départ et destination"
          >
            <ArrowUpDown size={17} />
          </button>

          <label className="search-input">
            <Navigation className="destination-color" size={19} />

            <input
              aria-label="Destination"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && search()}
              placeholder="Où souhaitez-vous aller ?"
            />
          </label>
        </div>

        <button
          type="button"
          className="location-button"
          onClick={useMyLocation}
          disabled={gpsLoading}
        >
          <LocateFixed size={17} />
          {gpsLoading ? 'Localisation...' : 'Utiliser ma position actuelle'}
        </button>

        {gpsMessage && (
          <p className="location-message" role="status">
            {gpsMessage}
          </p>
        )}

        <div className="date-row">
          <Clock3 size={16} />
          <span>Départ</span>

          <select
            value={date}
            onChange={(e) => setDate(e.target.value)}
            aria-label="Date du trajet"
          >
            <option>Aujourd’hui</option>
            <option>Demain</option>
            <option>Choisir une date</option>
          </select>
        </div>

        <Button
          size="lg"
          className="search-submit"
          onClick={search}
          disabled={!origin.trim() || !destination.trim()}
        >
          <Search size={18} />
          Comparer les trajets
        </Button>

        <div className="recent-section">
          <div className="section-row">
            <strong>Idées de destinations</strong>
            <span>Casablanca</span>
          </div>

          <div className="suggestion-list">
            {['Casa Voyageurs', 'Aïn Diab', 'Anfa Place'].map((place) => (
              <button
                key={place}
                onClick={() => setDestination(`${place}, Casablanca`)}
              >
                <MapPin size={15} />
                {place}
              </button>
            ))}
          </div>
        </div>

        <p className="simulation-note">
          Les offres de transport seront affichées selon les données réellement disponibles.
        </p>
      </Sheet>
    </main>
  )
}
