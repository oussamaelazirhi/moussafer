import { useNavigate } from 'react-router-dom'
import { Settings, ChevronRight, Bell, CreditCard, CircleHelp, LogOut, CarFront, UserRound } from 'lucide-react'
import BottomTabs from '../components/layout/BottomTabs'

export default function Profile() {
  const navigate = useNavigate()
  return <main className="profile-page">
    <header className="profile-header"><a className="brand" href="/app">Moussafer<span>.</span></a><button className="icon-button" aria-label="Paramètres"><Settings size={20}/></button></header>
    <section className="profile-identity"><div className="profile-avatar">VO</div><h1>Voyageur Moussafer</h1><p>votre.compte@exemple.ma</p><button className="outline-small">Modifier le profil</button></section>
    <section className="stats-grid"><div><strong>—</strong><span>Trajets</span></div><div><strong>— DH</strong><span>Économisés</span></div><div><strong>— kg</strong><span>CO₂ évité</span></div></section>
    <div className="profile-disclaimer">Les statistiques seront calculées à partir de vos trajets réels après connexion au backend.</div>
    <section className="profile-section"><h2>Votre espace</h2><button className="profile-menu-row"><UserRound/><span>Informations personnelles</span><ChevronRight/></button><button className="profile-menu-row"><Bell/><span>Notifications</span><ChevronRight/></button><button className="profile-menu-row"><CreditCard/><span>Moyens de paiement</span><ChevronRight/></button><button className="profile-menu-row"><CircleHelp/><span>Aide et support</span><ChevronRight/></button></section>
    <section className="profile-section"><h2>Mode d’utilisation</h2><button className="profile-menu-row"><CarFront/><span>Passer en mode chauffeur</span><ChevronRight/></button></section>
    <button className="logout-row" onClick={() => navigate('/login')}><LogOut size={18}/> Se déconnecter</button>
    <BottomTabs/>
  </main>
}