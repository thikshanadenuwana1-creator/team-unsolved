import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase.js'

export default function Admin() {
  const [access, setAccess] = useState('loading') // loading | allowed | denied

  useEffect(() => {
    let alive = true

    async function verify(session) {
      if (!session) {
        if (alive) setAccess('denied')
        return
      }
      const { data, error } = await supabase
        .from('admin_users')
        .select('user_id')
        .eq('user_id', session.user.id)
        .eq('active', true)
        .maybeSingle()

      if (!alive) return
      if (error || !data) {
        await supabase.auth.signOut()
        if (alive) setAccess('denied')
        return
      }
      setAccess('allowed')
    }

    supabase.auth.getSession().then(({ data, error }) => {
      if (error) {
        if (alive) setAccess('denied')
        return
      }
      verify(data.session)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        if (alive) setAccess('denied')
      } else {
        // Defer the database check until after the auth callback completes.
        Promise.resolve().then(() => verify(session))
      }
    })

    return () => {
      alive = false
      listener.subscription.unsubscribe()
    }
  }, [])

  if (access === 'loading') {
    return <div className="page page--narrow"><p className="loading">Checking admin access...</p></div>
  }
  if (access !== 'allowed') return <AdminLogin />
  return <Dashboard onSignOut={() => supabase.auth.signOut()} />
}

/* ---------------- LOGIN ---------------- */

function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleLogin(e) {
    e.preventDefault()
    setBusy(true)
    setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setError('Login failed. Check your email and password.')
    setBusy(false)
  }

  return (
    <div className="page page--narrow">
      <section className="form-page">
        <h1 className="section__title">ADMIN LOGIN</h1>
        <p className="form-page__intro">Private area — TEAM UNSOLVED administrators only.</p>
        <form className="form" onSubmit={handleLogin}>
          <div className="field">
            <label className="field__label" htmlFor="email">Email</label>
            <input id="email" type="email" className="field__input" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="field">
            <label className="field__label" htmlFor="password">Password</label>
            <input id="password" type="password" className="field__input" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          {error && <p className="field__error field__error--center">{error}</p>}
          <button className="btn btn--primary btn--full" disabled={busy}>{busy ? 'SIGNING IN...' : 'SIGN IN'}</button>
        </form>
      </section>
    </div>
  )
}

/* ---------------- DASHBOARD ---------------- */

const STATUS_LABEL = { pending: 'Pending', accepted: 'Accepted', rejected: 'Rejected' }

function Dashboard({ onSignOut }) {
  const [tab, setTab] = useState('applications')
  const [applications, setApplications] = useState([])
  const [profiles, setProfiles] = useState([])
  const [settings, setSettings] = useState({ group_link_1: '', group_link_2: '' })
  const [loading, setLoading] = useState(true)
  const [notice, setNotice] = useState('')

  async function loadAll() {
    setLoading(true)
    const [{ data: apps }, { data: profs }, { data: setts }] = await Promise.all([
      supabase.from('applications').select('*').order('created_at', { ascending: false }),
      supabase.from('profiles').select('*, applications(full_name)').order('created_at', { ascending: false }),
      supabase.from('settings').select('key, value'),
    ])
    setApplications(apps || [])
    setProfiles(profs || [])
    const s = { group_link_1: '', group_link_2: '' }
    ;(setts || []).forEach((x) => { s[x.key] = x.value || '' })
    setSettings(s)
    setLoading(false)
  }

  useEffect(() => { loadAll() }, [])

  const flash = (msg) => { setNotice(msg); setTimeout(() => setNotice(''), 3000) }

  async function updateApplication(id, patch) {
    const { error } = await supabase.from('applications').update(patch).eq('id', id)
    if (error) flash('Update failed.')
    else { flash('Saved.'); loadAll() }
  }

  async function deleteProfile(id) {
    if (!confirm('Remove this profile? It will disappear from the public site.')) return
    const { error } = await supabase.from('profiles').delete().eq('id', id)
    if (error) flash('Could not remove profile.')
    else { flash('Profile removed.'); loadAll() }
  }

  async function saveSettings() {
    const rows = [
      { key: 'group_link_1', value: settings.group_link_1 },
      { key: 'group_link_2', value: settings.group_link_2 },
    ]
    const { error } = await supabase.from('settings').upsert(rows, { onConflict: 'key' })
    flash(error ? 'Could not save links.' : 'WhatsApp group links saved.')
  }

  return (
    <div className="page page--wide">
      <section className="admin">
        <div className="admin__header">
          <h1 className="section__title section__title--small">ADMIN DASHBOARD</h1>
          <button className="btn btn--ghost btn--small" onClick={onSignOut}>SIGN OUT</button>
        </div>
        {notice && <p className="admin__notice">{notice}</p>}

        <div className="admin__tabs">
          <button className={tab === 'applications' ? 'active' : ''} onClick={() => setTab('applications')}>
            Applications ({applications.filter((a) => a.status === 'pending').length} pending)
          </button>
          <button className={tab === 'logos' ? 'active' : ''} onClick={() => setTab('logos')}>Logo Requests</button>
          <button className={tab === 'profiles' ? 'active' : ''} onClick={() => setTab('profiles')}>Profiles ({profiles.length})</button>
          <button className={tab === 'settings' ? 'active' : ''} onClick={() => setTab('settings')}>WhatsApp Groups</button>
        </div>

        {loading ? <p className="loading">Loading...</p> : (
          <>
            {tab === 'applications' && (
              <ApplicationsTab applications={applications} onUpdate={updateApplication} onChanged={loadAll} flash={flash} />
            )}
            {tab === 'logos' && <LogoRequestsTab applications={applications} />}
            {tab === 'profiles' && (
              <ProfilesTab profiles={profiles} onChanged={loadAll} flash={flash} deleteProfile={deleteProfile} />
            )}
            {tab === 'settings' && (
              <div className="admin__panel">
                <div className="field">
                  <label className="field__label">First WhatsApp Group Link</label>
                  <input className="field__input" value={settings.group_link_1} onChange={(e) => setSettings({ ...settings, group_link_1: e.target.value })} placeholder="https://chat.whatsapp.com/..." />
                </div>
                <div className="field">
                  <label className="field__label">Second WhatsApp Group Link</label>
                  <input className="field__input" value={settings.group_link_2} onChange={(e) => setSettings({ ...settings, group_link_2: e.target.value })} placeholder="https://chat.whatsapp.com/..." />
                </div>
                <button className="btn btn--primary" onClick={saveSettings}>SAVE GROUP LINKS</button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  )
}

/* ---------------- APPLICATIONS TAB ---------------- */

function ApplicationsTab({ applications, onUpdate, onChanged, flash }) {
  const [editingId, setEditingId] = useState(null)
  const [editForm, setEditForm] = useState(null)
  const [creatingProfileId, setCreatingProfileId] = useState(null)

  const startEdit = (app) => {
    setEditingId(app.id)
    setEditForm({ ...app })
    setCreatingProfileId(null)
  }

  const saveEdit = async () => {
    const { id, full_name, nickname, tiktok_username, age, dob, tiktok_url, preferred_role, final_role } = editForm
    await supabase.from('applications').update({
      full_name, nickname, tiktok_username, age: Number(age), dob, tiktok_url, preferred_role, final_role,
    }).eq('id', id)
    setEditingId(null)
    flash('Applicant details updated.')
    onChanged()
  }

  return (
    <div className="admin__list">
      {applications.length === 0 && <p className="profiles__empty">No applications yet.</p>}
      {applications.map((app) => (
        <div key={app.id} className={`admin-card admin-card--${app.status}`}>
          <div className="admin-card__head">
            <strong>{app.full_name}</strong> <span className="admin-card__nick">({app.nickname})</span>
            <span className={`badge badge--${app.status}`}>{STATUS_LABEL[app.status]}</span>
          </div>

          {editingId === app.id ? (
            <div className="admin-card__edit">
              {['full_name', 'nickname', 'tiktok_username', 'age', 'dob', 'tiktok_url'].map((k) => (
                <div className="field" key={k}>
                  <label className="field__label">{k.replace(/_/g, ' ')}</label>
                  <input className="field__input" type={k === 'age' ? 'number' : k === 'dob' ? 'date' : 'text'}
                    value={editForm[k]} onChange={(e) => setEditForm({ ...editForm, [k]: e.target.value })} />
                </div>
              ))}
              <div className="field-row">
                <div className="field">
                  <label className="field__label">Preferred role</label>
                  <select className="field__input" value={editForm.preferred_role} onChange={(e) => setEditForm({ ...editForm, preferred_role: e.target.value })}>
                    <option value="member">Member</option><option value="leader">Leader</option>
                  </select>
                </div>
                <div className="field">
                  <label className="field__label">Final role (admin decides)</label>
                  <select className="field__input" value={editForm.final_role || ''} onChange={(e) => setEditForm({ ...editForm, final_role: e.target.value || null })}>
                    <option value="">Undecided</option><option value="leader">Leader</option><option value="member">Member</option>
                  </select>
                </div>
              </div>
              <div className="admin-card__actions">
                <button className="btn btn--primary btn--small" onClick={saveEdit}>SAVE</button>
                <button className="btn btn--ghost btn--small" onClick={() => setEditingId(null)}>CANCEL</button>
              </div>
            </div>
          ) : (
            <>
              <p className="admin-card__detail">TikTok: {app.tiktok_username} — <a href={app.tiktok_url} target="_blank" rel="noopener noreferrer">profile</a></p>
              <p className="admin-card__detail">Age {app.age} · DOB {app.dob} · Prefers: {app.preferred_role}{app.final_role ? ` · Final: ${app.final_role}` : ''}</p>
              {app.admin_name && (
                <p className="admin-card__detail">Logo Request → Admin Name: <strong>{app.admin_name}</strong> · Logo Name: <strong>{app.logo_name}</strong></p>
              )}
              <div className="admin-card__actions">
                {app.status !== 'accepted' && <button className="btn btn--accept btn--small" onClick={() => onUpdate(app.id, { status: 'accepted' })}>ACCEPT</button>}
                {app.status !== 'rejected' && <button className="btn btn--reject btn--small" onClick={() => onUpdate(app.id, { status: 'rejected' })}>REJECT</button>}
                <button className="btn btn--ghost btn--small" onClick={() => startEdit(app)}>EDIT</button>
                {app.status === 'accepted' && (
                  <button className="btn btn--primary btn--small" onClick={() => { setCreatingProfileId(creatingProfileId === app.id ? null : app.id); setEditingId(null) }}>
                    {creatingProfileId === app.id ? 'CLOSE' : 'UPLOAD LOGO / CREATE PROFILE'}
                  </button>
                )}
              </div>
              {creatingProfileId === app.id && (
                <CreateProfileForm app={app} onDone={() => { setCreatingProfileId(null); onChanged(); flash('Profile created (unpublished). Publish it in the Profiles tab.') }} />
              )}
            </>
          )}
        </div>
      ))}
    </div>
  )
}

/* Upload the FINISHED official logo + create a (private) profile.
   NOTHING is published automatically — publication is a separate manual action. */

function CreateProfileForm({ app, onDone }) {
  const [displayName, setDisplayName] = useState(app.nickname || app.full_name)
  const [role, setRole] = useState(app.final_role || app.preferred_role || 'member')
  const [file, setFile] = useState(null)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')

  async function handleCreate(e) {
    e.preventDefault()
    if (!file) { setErr('Choose the finished logo image first.'); return }
    setBusy(true); setErr('')
    const path = `${app.id}/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.\-_]/g, '_')}`
    const { error: upErr } = await supabase.storage.from('logos').upload(path, file)
    if (upErr) { setErr('Logo upload failed: ' + upErr.message); setBusy(false); return }
    const { data: urlData } = supabase.storage.from('logos').getPublicUrl(path)
    const { error: insErr } = await supabase.from('profiles').insert({
      application_id: app.id,
      display_name: displayName.trim(),
      role,
      logo_url: urlData.publicUrl,
      published: false, // NEVER auto-publish
    })
    if (insErr) { setErr('Could not create profile: ' + insErr.message); setBusy(false); return }
    await supabase.from('applications').update({ final_role: role }).eq('id', app.id)
    setBusy(false)
    onDone()
  }

  return (
    <form className="admin-card__edit" onSubmit={handleCreate}>
      <p className="field__label">Create official profile (stays PRIVATE until you publish it)</p>
      <div className="field">
        <label className="field__label">Display name (public)</label>
        <input className="field__input" value={displayName} onChange={(e) => setDisplayName(e.target.value)} required />
      </div>
      <div className="field">
        <label className="field__label">Section</label>
        <select className="field__input" value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="member">Members</option><option value="leader">Leaders</option>
        </select>
      </div>
      <div className="field">
        <label className="field__label">Finished official logo (you created it)</label>
        <input className="field__input" type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} />
      </div>
      {err && <p className="field__error">{err}</p>}
      <button className="btn btn--primary btn--small" disabled={busy}>{busy ? 'UPLOADING...' : 'UPLOAD LOGO & CREATE PROFILE'}</button>
    </form>
  )
}

/* ---------------- LOGO REQUESTS TAB ---------------- */

function LogoRequestsTab({ applications }) {
  const withLogo = applications.filter((a) => a.admin_name || a.logo_name)
  return (
    <div className="admin__list">
      {withLogo.length === 0 && <p className="profiles__empty">No logo requests yet.</p>}
      {withLogo.map((a) => (
        <div key={a.id} className="admin-card">
          <div className="admin-card__head"><strong>{a.full_name}</strong> <span className={`badge badge--${a.status}`}>{STATUS_LABEL[a.status]}</span></div>
          <p className="admin-card__detail">Admin Name: <strong>{a.admin_name || '—'}</strong></p>
          <p className="admin-card__detail">Logo Name: <strong>{a.logo_name || '—'}</strong></p>
        </div>
      ))}
    </div>
  )
}

/* ---------------- PROFILES TAB ---------------- */

function ProfilesTab({ profiles, onChanged, flash, deleteProfile }) {
  const [roleEdit, setRoleEdit] = useState({})

  async function togglePublish(p) {
    await supabase.from('profiles').update({ published: !p.published }).eq('id', p.id)
    flash(p.published ? 'Profile unpublished (hidden from public site).' : 'Profile published!')
    onChanged()
  }

  async function changeRole(p, role) {
    await supabase.from('profiles').update({ role }).eq('id', p.id)
    flash('Role updated.')
    onChanged()
  }

  const leaders = profiles.filter((p) => p.role === 'leader')
  const members = profiles.filter((p) => p.role === 'member')

  const renderCard = (p) => (
    <div key={p.id} className={`admin-card ${p.published ? 'admin-card--published' : ''}`}>
      <div className="admin-card__head">
        {p.logo_url && <img className="admin-card__thumb" src={p.logo_url} alt="" />}
        <strong>{p.display_name}</strong>
        <span className={`badge ${p.published ? 'badge--accepted' : 'badge--pending'}`}>{p.published ? 'PUBLISHED' : 'UNPUBLISHED'}</span>
      </div>
      <p className="admin-card__detail">Applicant: {p.applications?.full_name || '—'}</p>
      <div className="admin-card__actions">
        <select className="field__input field__input--inline" value={p.role} onChange={(e) => changeRole(p, e.target.value)}>
          <option value="leader">Leader</option><option value="member">Member</option>
        </select>
        <button className="btn btn--accept btn--small" onClick={() => togglePublish(p)}>{p.published ? 'UNPUBLISH' : 'PUBLISH'}</button>
        <button className="btn btn--reject btn--small" onClick={() => deleteProfile(p.id)}>REMOVE</button>
      </div>
    </div>
  )

  return (
    <div>
      <h2 className="admin__subheading">LEADERS ({leaders.length})</h2>
      <div className="admin__list">{leaders.map(renderCard)}{leaders.length === 0 && <p className="profiles__empty">No Leader profiles.</p>}</div>
      <h2 className="admin__subheading">MEMBERS ({members.length})</h2>
      <div className="admin__list">{members.map(renderCard)}{members.length === 0 && <p className="profiles__empty">No Member profiles.</p>}</div>
    </div>
  )
}
