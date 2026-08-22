import { useState, useRef } from 'react'
import { updateGoals, updateInterests, uploadAvatar, removeAvatar } from '../api'
import { TEST_MODE, MOCK_EVIDENCE } from '../mock'

const BASE = 'http://localhost:8000'
const ALLOWED = ['image/jpeg', 'image/jpg', 'image/png']
const MAX_MB = 5 * 1024 * 1024

function AvatarEditor({ name, avatarUrl, onUpdate }) {
  const [preview, setPreview] = useState(avatarUrl)
  const [menu, setMenu] = useState(false)
  const [error, setError] = useState('')
  const fileRef = useRef()
  const cameraRef = useRef()

  async function handleFile(file) {
    setError('')
    if (!ALLOWED.includes(file.type)) return setError('Only JPG/PNG allowed')
    if (file.size > MAX_MB) return setError('Max 5 MB')
    setPreview(URL.createObjectURL(file))
    setMenu(false)
    try {
      const data = await uploadAvatar(file)
      onUpdate(BASE + data.avatar)
    } catch (e) {
      setError(e.message)
    }
  }

  async function handleRemove() {
    setMenu(false)
    await removeAvatar()
    setPreview(null)
    onUpdate(null)
  }

  return (
    <div className="avatar-wrap">
      <div className="avatar-circle" onClick={() => setMenu(m => !m)}>
        {preview
          ? <img src={preview} alt="avatar" className="avatar-img" />
          : <span className="avatar-letter">{name[0].toUpperCase()}</span>}
        <div className="avatar-overlay">✏️</div>
      </div>
      {menu && (
        <div className="avatar-menu">
          <button onClick={() => { setMenu(false); fileRef.current.click() }}>📁 Upload from device</button>
          <button onClick={() => { setMenu(false); cameraRef.current.click() }}>📷 Take a photo</button>
          {preview && <button onClick={handleRemove}>🗑 Remove picture</button>}
        </div>
      )}
      {error && <div className="avatar-error">{error}</div>}
      <input ref={fileRef} type="file" accept=".jpg,.jpeg,.png" hidden onChange={e => e.target.files[0] && handleFile(e.target.files[0])} />
      <input ref={cameraRef} type="file" accept="image/*" capture="user" hidden onChange={e => e.target.files[0] && handleFile(e.target.files[0])} />
    </div>
  )
}

function TagEditor({ label, items, onSave }) {
  const [editing, setEditing] = useState(false)
  const [input, setInput] = useState('')
  const [list, setList] = useState(items)

  function add() {
    const val = input.trim()
    if (val && !list.includes(val)) setList([...list, val])
    setInput('')
  }

  async function save() {
    const val = input.trim()
    const finalList = val && !list.includes(val) ? [...list, val] : list
    setList(finalList)
    setInput('')
    await onSave(finalList)
    setEditing(false)
  }

  return (
    <div className="tag-editor">
      <div className="tag-editor-header">
        <span className="section-label">{label}</span>
        {!editing && <button className="btn-ghost" onClick={() => setEditing(true)}>Edit</button>}
      </div>
      <div className="tags">
        {list.map(t => (
          <span key={t} className="tag">
            {t}
            {editing && <button onClick={() => setList(list.filter(x => x !== t))}>×</button>}
          </span>
        ))}
        {list.length === 0 && <span className="empty">None added yet</span>}
      </div>
      {editing && (
        <div className="tag-input-row">
          <input value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && add()} placeholder="Type and press Enter" />
          <button className="btn-primary" onClick={save}>Save</button>
          <button className="btn-ghost" onClick={() => { setEditing(false); setList(items) }}>Cancel</button>
        </div>
      )}
    </div>
  )
}

function EvidenceCard({ module, data }) {
  const labels = {
    academic: '📚 Academic',
    skill_intelligence: '🧠 Skill Intelligence',
    study_plan: '📅 Study Plan',
    campus: '🏫 Campus',
  }
  const progress = data.progress ?? data.readiness ?? null
  return (
    <div className="evidence-card">
      <div className="evidence-title">{labels[module] || module}</div>
      {Object.entries(data).filter(([k]) => k !== 'progress' && k !== 'readiness').map(([k, v]) => (
        <div key={k} className="evidence-row"><span className="evidence-key">{k}</span><span>{String(v)}</span></div>
      ))}
      {progress !== null && (
        <div className="evidence-progress-bar">
          <div className="evidence-progress-fill" style={{ width: `${progress}%` }} />
          <span className="evidence-progress-label">{progress}%</span>
        </div>
      )}
    </div>
  )
}

export default function Dashboard({ profile, onLogout }) {
  const { name, email, role, evidence } = profile
  const [goals, setGoals] = useState(profile.goals)
  const [interests, setInterests] = useState(profile.interests)
  const [avatar, setAvatar] = useState(profile.avatar || null)
  const evidenceEntries = Object.entries(TEST_MODE ? MOCK_EVIDENCE : (evidence || {}))

  async function saveGoals(list) {
    await updateGoals(list)
    setGoals(list)
  }

  async function saveInterests(list) {
    await updateInterests(list)
    setInterests(list)
  }

  return (
    <div className="dashboard">
      <header className="dash-header">
        <span className="brand">Youni</span>
        <div className="user-info">
          <span>{name}</span>
          <button className="btn-ghost" onClick={onLogout}>Logout</button>
        </div>
      </header>

      <main className="dash-main">
        {/* Profile card */}
        <section className="card profile-card">
          <AvatarEditor name={name} avatarUrl={avatar} onUpdate={setAvatar} />
          <div>
            <div className="profile-name">{name}</div>
            <div className="profile-meta">{email} · <span className="role-badge">{role}</span></div>
          </div>
        </section>

        {/* Goals & Interests */}
        <div className="two-col">
          <section className="card">
            <TagEditor label="Goals" items={goals} onSave={saveGoals} />
          </section>
          <section className="card">
            <TagEditor label="Interests" items={interests} onSave={saveInterests} />
          </section>
        </div>

        {/* Evidence from other modules */}
        <section className="card">
          <div className="section-label">Evidence & Progress</div>
          {evidenceEntries.length === 0 ? (
            <div className="empty-state">
              No evidence yet — complete quizzes, assessments or projects to see your progress here.
            </div>
          ) : (
            <div className="evidence-grid">
              {evidenceEntries.map(([mod, data]) => (
                <EvidenceCard key={mod} module={mod} data={data} />
              ))}
            </div>
          )}
        </section>

        {/* Placeholder cards for modules not yet integrated */}
        <div className="module-placeholders">
          {['Skill Intelligence', 'Study Plan', 'Campus Network', 'Team Matching', 'AI Tool Advisor'].map(m => (
            <div key={m} className="placeholder-card">
              <div className="placeholder-title">{m}</div>
              <div className="placeholder-sub">Coming from team integration</div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
