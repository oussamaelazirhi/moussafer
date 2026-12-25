import { Navigate, Route, Routes } from 'react-router-dom'
import AppShell from './components/layout/AppShell'
import Auth from './screens/Auth'
import Home from './screens/Home'
import Results from './screens/Results'
import RideTracking from './screens/RideTracking'
import Profile from './screens/Profile'

export default function App() {
  return <Routes>
    <Route path="/" element={<Navigate to="/app" replace/>}/>
    <Route path="/register" element={<Auth mode="register"/>}/>
    <Route path="/login" element={<Auth mode="login"/>}/>
    <Route path="/app" element={<AppShell><Home/></AppShell>}/>
    <Route path="/app/search" element={<AppShell><Results/></AppShell>}/>
    <Route path="/app/ride/:id" element={<AppShell><RideTracking/></AppShell>}/>
    <Route path="/app/profile" element={<AppShell><Profile/></AppShell>}/>
    <Route path="/app/trips" element={<Navigate to="/app/search" replace/>}/>
    <Route path="*" element={<Navigate to="/app" replace/>}/>
  </Routes>
}