import { useEffect, useRef } from 'react'
import { googleLogin } from '../api'

/* global google */
export default function Login({ onLogin }) {
  const btnRef = useRef(null)

  useEffect(() => {
    if (!window.google) return
    google.accounts.id.initialize({
      client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
      callback: async ({ credential }) => {
        const data = await googleLogin(credential)
        localStorage.setItem('token', data.access_token)
        onLogin(data)
      },
    })
    google.accounts.id.renderButton(btnRef.current, { theme: 'outline', size: 'large' })
  }, [onLogin])

  return (
    <div className="login-page">
      <div className="login-card">
        <h1 className="brand">Youni</h1>
        <p className="tagline">Your learning, skills & campus — unified.</p>
        <div ref={btnRef} />
      </div>
    </div>
  )
}
