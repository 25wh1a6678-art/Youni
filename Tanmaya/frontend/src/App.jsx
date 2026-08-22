import { useState, useEffect } from 'react'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import { getProfile } from './api'
import './App.css'

export default function App() {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (localStorage.getItem('token')) {
      getProfile().then(setProfile).catch(() => localStorage.removeItem('token')).finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [])

  function handleLogin(data) {
    getProfile().then(setProfile)
  }

  function handleLogout() {
    localStorage.removeItem('token')
    setProfile(null)
  }

  if (loading) return <div className="loading">Loading…</div>

  return profile
    ? <Dashboard profile={profile} onLogout={handleLogout} />
    : <Login onLogin={handleLogin} />
}
