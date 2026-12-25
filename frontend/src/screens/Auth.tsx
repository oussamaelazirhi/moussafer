import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, TrainFront, Bike, MapPin, ShieldCheck } from 'lucide-react'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'

export default function Auth({ mode }: { mode: 'login' | 'register' }) {
  const navigate = useNavigate()
  const [role, setRole] = useState<'Voyageur' | 'Chauffeur'>('Voyageur')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [phone, setPhone] = useState('')
  const isRegister = mode === 'register'

  function submit(event: FormEvent) {
    event.preventDefault()
    // Démonstration uniquement : à remplacer par l'authentification FastAPI.
    navigate('/app')
  }

  return <main className="auth-page">
    <section className="auth-story">
      <Link to="/app" className="brand brand-light">Moussafer<span>.</span></Link>
      <div className="story-pill">Mobilité intelligente · Casablanca</div>
      <div className="story-copy">
        <h1>Tous vos trajets.<br/><em>Une seule app.</em></h1>
        <p>Comparez les moyens de transport, trouvez un trajet adapté à vos besoins et explorez une nouvelle façon de vous déplacer au Maroc.</p>
        <div className="story-modes"><span><TrainFront size={16}/> Tramway</span><span><MapPin size={16}/> Intervilles</span><span><Bike size={16}/> Mobilité douce</span></div>
      </div>
      <div className="story-foot"><ShieldCheck size={15}/> Une expérience de mobilité pensée pour vous.</div>
      <div className="story-orb orb-one"/><div className="story-orb orb-two"/>
    </section>
    <section className="auth-form-side">
      <div className="auth-form-wrap">
        <Link to="/app" className="brand brand-mobile">Moussafer<span>.</span></Link>
        <span className="eyebrow">{isRegister ? 'BIENVENUE À BORD' : 'HEUREUX DE VOUS REVOIR'}</span>
        <h2>{isRegister ? 'Créer votre compte' : 'Bon retour !'}</h2>
        <p className="auth-subtitle">{isRegister ? 'Rejoignez Moussafer et simplifiez vos déplacements.' : 'Connectez-vous pour retrouver vos trajets.'}</p>
        <form onSubmit={submit} className="auth-form">
          {isRegister && <>
            <Input label="Nom complet" placeholder="Ex. Oussama El Azirhi" value={name} onChange={e => setName(e.target.value)} required/>
            <Input label="Téléphone" placeholder="+212 6 00 00 00 00" value={phone} onChange={e => setPhone(e.target.value)} required/>
            <div className="field"><span className="field-label">Je souhaite utiliser Moussafer comme</span><div className="role-switch">
              {(['Voyageur', 'Chauffeur'] as const).map(r => <button type="button" key={r} onClick={() => setRole(r)} className={role === r ? 'role-active' : ''}>{r}</button>)}
            </div></div>
          </>}
          <Input label="Adresse e-mail" type="email" placeholder="vous@exemple.ma" value={email} onChange={e => setEmail(e.target.value)} required/>
          <Input label="Mot de passe" type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required minLength={6}/>
          <Button type="submit" size="lg" className="auth-submit">{isRegister ? 'Créer mon compte' : 'Se connecter'} <ArrowRight size={17}/></Button>
        </form>
        <p className="auth-switch">{isRegister ? 'Vous avez déjà un compte ?' : 'Vous n’avez pas encore de compte ?'} <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Se connecter' : 'Créer un compte'}</Link></p>
        <p className="demo-note">Prototype : l’authentification sera connectée au backend dans une prochaine étape.</p>
      </div>
    </section>
  </main>
}