import { Home, Search, MapPinned, UserRound } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const items = [
  { to: '/app', label: 'Accueil', icon: Home, end: true },
  { to: '/app/search', label: 'Rechercher', icon: Search },
  { to: '/app/trips', label: 'Trajets', icon: MapPinned },
  { to: '/app/profile', label: 'Moi', icon: UserRound },
]

export default function BottomTabs() {
  return <nav className="bottom-tabs">{items.map(({ to, label, icon: Icon, end }) =>
    <NavLink key={to} to={to} end={end} className={({ isActive }) => `tab-link ${isActive ? 'active' : ''}`}>
      <Icon size={20} strokeWidth={2.2}/><span>{label}</span>
    </NavLink>
  )}</nav>
}