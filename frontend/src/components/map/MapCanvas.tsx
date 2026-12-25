import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

type Props = {
  origin?: string
  destination?: string
  compact?: boolean
}

type Coordinates = {
  lat: number
  lon: number
}

async function geocode(place: string): Promise<Coordinates | null> {
  const params = new URLSearchParams({
    q: `${place}, Morocco`,
    format: 'jsonv2',
    limit: '1',
    countrycodes: 'ma',
  })

  const response = await fetch(
    `https://nominatim.openstreetmap.org/search?${params}`
  )

  if (!response.ok) throw new Error('Geocoding indisponible')

  const results = await response.json()
  if (!results.length) return null

  return {
    lat: Number(results[0].lat),
    lon: Number(results[0].lon),
  }
}

export default function MapCanvas({
  origin,
  destination,
  compact = false,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<L.Map | null>(null)
  const layersRef = useRef<L.LayerGroup | null>(null)
  const [status, setStatus] = useState('Casablanca · carte réelle')

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    const map = L.map(containerRef.current).setView([33.5731, -7.5898], 12)

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map)

    mapRef.current = map
    layersRef.current = L.layerGroup().addTo(map)

    const resize = () => map.invalidateSize()
    setTimeout(resize, 300)
    window.addEventListener('resize', resize)

    return () => {
      window.removeEventListener('resize', resize)
      map.remove()
      mapRef.current = null
      layersRef.current = null
    }
  }, [])

  useEffect(() => {
    let cancelled = false

    const timer = setTimeout(async () => {
      const map = mapRef.current
      const layers = layersRef.current
      if (!map || !layers) return

      layers.clearLayers()

      if (!origin?.trim() && !destination?.trim()) {
        map.setView([33.5731, -7.5898], 12)
        setStatus('Casablanca · carte réelle')
        return
      }

      try {
        setStatus('Localisation des adresses...')

        const start = origin?.trim() ? await geocode(origin.trim()) : null
        if (cancelled) return

        if (start) {
          L.circleMarker([start.lat, start.lon], {
            radius: 9,
            color: '#fff',
            weight: 3,
            fillColor: '#087f5b',
            fillOpacity: 1,
          }).bindPopup(`Départ : ${origin}`).addTo(layers)
        }

        if (origin?.trim() && !start) {
          setStatus('Adresse de départ introuvable')
        }

        if (destination?.trim()) {
          await new Promise(resolve => setTimeout(resolve, 1100))
        }

        if (cancelled) return

        const end = destination?.trim()
          ? await geocode(destination.trim())
          : null

        if (cancelled) return

        if (end) {
          L.circleMarker([end.lat, end.lon], {
            radius: 9,
            color: '#fff',
            weight: 3,
            fillColor: '#dc542e',
            fillOpacity: 1,
          }).bindPopup(`Destination : ${destination}`).addTo(layers)
        }

        if (destination?.trim() && !end) {
          setStatus('Destination introuvable')
        }

        if (start && end) {
          setStatus('Calcul de l’itinéraire...')

          const url =
            `https://router.project-osrm.org/route/v1/driving/` +
            `${start.lon},${start.lat};${end.lon},${end.lat}` +
            '?overview=full&geometries=geojson'

          const response = await fetch(url)
          if (!response.ok) throw new Error('Route indisponible')

          const data = await response.json()
          if (cancelled) return

          if (data.routes?.length) {
            const route = data.routes[0]
            const points = route.geometry.coordinates.map(
              ([lon, lat]: [number, number]) => [lat, lon] as L.LatLngTuple
            )

            L.polyline(points, {
              color: '#087f5b',
              weight: 5,
              opacity: 0.85,
            }).addTo(layers)

            map.fitBounds(L.latLngBounds(points), { padding: [45, 45] })

            setStatus(
              `Itinéraire indicatif · ${(route.distance / 1000).toFixed(1)} km · ${Math.round(route.duration / 60)} min`
            )
            return
          }
        }

        const point = start || end
        if (point) {
          map.setView([point.lat, point.lon], 14)
          setStatus('Lieu localisé')
        } else {
          map.setView([33.5731, -7.5898], 12)
          setStatus('Adresses non localisées')
        }
      } catch {
        if (!cancelled) setStatus('Carte disponible · itinéraire indisponible')
      }
    }, 900)

    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [origin, destination])

  return (
    <div
      className={`map-canvas ${compact ? 'map-compact' : ''}`}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
    >
      <div ref={containerRef} style={{ position: 'absolute', inset: 0 }} />

      <div style={{
        position: 'absolute',
        zIndex: 1000,
        top: 18,
        left: '50%',
        transform: 'translateX(-50%)',
        background: 'white',
        borderRadius: 24,
        padding: '10px 16px',
        boxShadow: '0 2px 12px #0002',
        fontSize: 12,
        fontWeight: 600,
        whiteSpace: 'nowrap',
        pointerEvents: 'none',
      }}>
        <span style={{ color: '#087f5b' }}>● </span>{status}
      </div>
    </div>
  )
}
