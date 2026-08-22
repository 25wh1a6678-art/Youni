const BASE = 'http://localhost:8000'

function authHeaders() {
  const token = localStorage.getItem('token')
  return { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }
}

export async function googleLogin(idToken) {
  const res = await fetch(`${BASE}/auth/google`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token: idToken }),
  })
  if (!res.ok) throw new Error('Login failed')
  return res.json()
}

export async function getProfile() {
  const res = await fetch(`${BASE}/profile/me`, { headers: authHeaders() })
  if (!res.ok) throw new Error('Unauthorized')
  return res.json()
}

export async function updateGoals(goals) {
  const res = await fetch(`${BASE}/profile/goals`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify(goals),
  })
  return res.json()
}

export async function updateInterests(interests) {
  const res = await fetch(`${BASE}/profile/interests`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify(interests),
  })
  return res.json()
}

export async function uploadAvatar(file) {
  const form = new FormData()
  form.append('file', file)
  const res = await fetch(`${BASE}/profile/avatar`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    body: form,
  })
  if (!res.ok) throw new Error((await res.json()).detail)
  return res.json()
}

export async function removeAvatar() {
  const res = await fetch(`${BASE}/profile/avatar`, { method: 'DELETE', headers: authHeaders() })
  return res.json()
}
