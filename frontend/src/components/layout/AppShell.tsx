import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { UserRound } from 'lucide-react'
import BottomTabs from './BottomTabs'

export default function AppShell({ children }: { children: ReactNode }) {
  const location = useLocation()
  const hideTabs = location.pathname.includes('/ride/')
  return <div className="app-shell">
    <header className="floating-header">
      <Link to="/app" className="brand brand-pill">Moussafer<span>.</span></Link>
      <Link to="/app/profile" className="avatar-button" aria-label="Ouvrir le profil"><UserRound size={19}/></Link>
    </header>
    {children}
    {!hideTabs && <BottomTabs/>}
  </div>
}