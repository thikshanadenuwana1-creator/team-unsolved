import { useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase.js'
import Footer from '../components/Footer.jsx'

// EXACT WhatsApp contacts from the requirements
const WHATSAPP_CONTACTS = [
  { display: '+94 76 326 8455', number: '94763268455' },
  { display: '0701344952', number: '94701344952' },
]

function buildWhatsAppUrl(number, adminName, logoName) {
  // Exact required message. Nothing else is added — no URLs, no registration data.
  const message = [
    'Hello TEAM UNSOLVED Logo Admin,',
    '',
    `Admin Name: ${adminName}`,
    '',
    `Logo Name: ${logoName}`,
    '',
    'Please create my TEAM UNSOLVED logo.',
    '',
    'Thank you!',
  ].join('\n')
  // Properly URL-encoded, opens WhatsApp with the message PREPARED (never auto-sent).
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

const initialForm = {
  full_name: '',
  nickname: '',
  tiktok_username: '',
  age: '',
  dob: '',
  tiktok_url: '',
  preferred_role: 'member',
  admin_name: '',
  logo_name: '',
}

export default function Register() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [groupLinks, setGroupLinks] = useState(null)

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }))
    setErrors((er) => ({ ...er, [key]: undefined }))
  }

  // Both logo-request fields completed -> buttons become active/green
  const logoReady = form.admin_name.trim().length > 0 && form.logo_name.trim().length > 0

  function validate() {
    const er = {}
    if (!form.full_name.trim()) er.full_name = 'Full name is required.'
    if (!form.nickname.trim()) er.nickname = 'Nickname is required.'
    if (!form.tiktok_username.trim()) er.tiktok_username = 'TikTok username is required.'
    const age = Number(form.age)
    if (!form.age || Number.isNaN(age) || age < 5 || age > 120) er.age = 'Enter a valid age.'
    if (!form.dob) er.dob = 'Date of birth is required.'
    if (!form.tiktok_url.trim()) {
      er.tiktok_url = 'TikTok profile URL is required.'
    } else if (!/^https?:\/\/.+\..+/.test(form.tiktok_url.trim())) {
      er.tiktok_url = 'Enter a valid URL starting with http:// or https://'
    }
    setErrors(er)
    return Object.keys(er).length === 0
  }

  // IMPORTANT: form state lives in React state, so navigating to WhatsApp
  // and coming back does NOT clear anything.
  async function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)

    const { error } = await supabase.from('applications').insert({
      full_name: form.full_name.trim(),
      nickname: form.nickname.trim(),
      tiktok_username: form.tiktok_username.trim(),
      age: Number(form.age),
      dob: form.dob,
      tiktok_url: form.tiktok_url.trim(),
      preferred_role: form.preferred_role,
      admin_name: form.admin_name.trim() || null,
      logo_name: form.logo_name.trim() || null,
      status: 'pending',
    })

    if (error) {
      setErrors({ submit: 'Could not save your registration. Please try again.' })
      setSubmitting(false)
      return
    }

    // Fetch the two WhatsApp group links configured in the admin dashboard
    const { data: settings } = await supabase
      .from('settings')
      .select('key, value')
      .in('key', ['group_link_1', 'group_link_2'])

    const links = { group_link_1: '', group_link_2: '' }
    ;(settings || []).forEach((s) => { links[s.key] = s.value || '' })
    setGroupLinks(links)
    setSubmitted(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (submitted) {
    return (
      <div className="page page--narrow">
        <section className="success">
          <div className="success__icon">{'\u2705'}</div>
          <h1 className="success__title">Registration Submitted!</h1>
          <p className="success__text">
            Your application has been received and is <strong>Pending</strong> admin review.
          </p>

          <h2 className="success__subtitle">Join our WhatsApp Groups</h2>
          {groupLinks && (groupLinks.group_link_1 || groupLinks.group_link_2) ? (
            <div className="success__links">
              {groupLinks.group_link_1 && (
                <a className="btn btn--whatsapp" href={groupLinks.group_link_1} target="_blank" rel="noopener noreferrer">
                  JOIN WHATSAPP GROUP 1
                </a>
              )}
              {groupLinks.group_link_2 && (
                <a className="btn btn--whatsapp" href={groupLinks.group_link_2} target="_blank" rel="noopener noreferrer">
                  JOIN WHATSAPP GROUP 2
                </a>
              )}
            </div>
          ) : (
            <p className="success__note">
              Group links have not been configured by the admin yet. Please check back soon.
            </p>
          )}

          <Link to="/" className="success__home">{'\u2190'} Back to Home</Link>
        </section>
        <Footer />
      </div>
    )
  }

  const inputClass = (key) => `field__input ${errors[key] ? 'field__input--error' : ''}`

  return (
    <div className="page page--narrow">
      <section className="form-page">
        <h1 className="section__title">REGISTRATION</h1>
        <p className="section__sinhala">ලියාපදිංචි වෙන්න</p>
        <p className="form-page__intro">
          Fill in your details below. Your final role (Leader or Member) is decided by the team admin.
        </p>

        <form className="form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label className="field__label" htmlFor="full_name">Full Name</label>
            <input id="full_name" className={inputClass('full_name')} value={form.full_name} onChange={set('full_name')} placeholder="Your full name" />
            {errors.full_name && <p className="field__error">{errors.full_name}</p>}
          </div>

          <div className="field">
            <label className="field__label" htmlFor="nickname">Nickname</label>
            <input id="nickname" className={inputClass('nickname')} value={form.nickname} onChange={set('nickname')} placeholder="Your nickname" />
            {errors.nickname && <p className="field__error">{errors.nickname}</p>}
          </div>

          <div className="field">
            <label className="field__label" htmlFor="tiktok_username">TikTok Username</label>
            <input id="tiktok_username" className={inputClass('tiktok_username')} value={form.tiktok_username} onChange={set('tiktok_username')} placeholder="@yourusername" />
            {errors.tiktok_username && <p className="field__error">{errors.tiktok_username}</p>}
          </div>

          <div className="field-row">
            <div className="field">
              <label className="field__label" htmlFor="age">Age</label>
              <input id="age" type="number" min="5" max="120" className={inputClass('age')} value={form.age} onChange={set('age')} placeholder="18" />
              {errors.age && <p className="field__error">{errors.age}</p>}
            </div>
            <div className="field">
              <label className="field__label" htmlFor="dob">Date of Birth</label>
              <input id="dob" type="date" className={inputClass('dob')} value={form.dob} onChange={set('dob')} />
              {errors.dob && <p className="field__error">{errors.dob}</p>}
            </div>
          </div>

          <div className="field">
            <label className="field__label" htmlFor="tiktok_url">TikTok Profile URL</label>
            <input id="tiktok_url" type="url" className={inputClass('tiktok_url')} value={form.tiktok_url} onChange={set('tiktok_url')} placeholder="https://www.tiktok.com/@yourusername" />
            {errors.tiktok_url && <p className="field__error">{errors.tiktok_url}</p>}
          </div>

          <div className="field">
            <label className="field__label" htmlFor="preferred_role">Preferred Role</label>
            <select id="preferred_role" className="field__input" value={form.preferred_role} onChange={set('preferred_role')}>
              <option value="member">Member (preferred)</option>
              <option value="leader">Leader (preferred)</option>
            </select>
            <p className="field__hint">This is only a preference — the admin makes the final decision.</p>
          </div>

          {/* 5.1 LOGO REQUEST — EXACTLY TWO FIELDS */}
          <fieldset className="logo-request">
            <legend className="logo-request__title">LOGO REQUEST</legend>
            <p className="field__hint">Request your official TEAM UNSOLVED logo. Only these two fields are needed.</p>

            <div className="field">
              <label className="field__label" htmlFor="admin_name">Admin Name</label>
              <input id="admin_name" className="field__input" value={form.admin_name} onChange={set('admin_name')} placeholder="Admin name" />
            </div>
            <div className="field">
              <label className="field__label" htmlFor="logo_name">Logo Name</label>
              <input id="logo_name" className="field__input" value={form.logo_name} onChange={set('logo_name')} placeholder="Name to print on the logo" />
            </div>

            {!logoReady && (
              <p className="logo-request__hint">Fill both fields above to activate the WhatsApp buttons.</p>
            )}

            <div className="logo-request__buttons">
              {WHATSAPP_CONTACTS.map((c) => (
                <a
                  key={c.number}
                  href={logoReady ? buildWhatsAppUrl(c.number, form.admin_name.trim(), form.logo_name.trim()) : undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-disabled={!logoReady}
                  onClick={(e) => { if (!logoReady) e.preventDefault() }}
                  className={`btn btn--whatsapp ${logoReady ? 'btn--whatsapp-active' : 'btn--inactive'}`}
                >
                  WhatsApp: {c.display}
                </a>
              ))}
            </div>
            <p className="field__hint">
              The message is prepared automatically — you must press Send inside WhatsApp yourself.
              After sending, return here and press Submit Registration below.
            </p>
          </fieldset>

          {errors.submit && <p className="field__error field__error--center">{errors.submit}</p>}

          <button type="submit" className="btn btn--primary btn--full" disabled={submitting}>
            {submitting ? 'SUBMITTING...' : 'SUBMIT REGISTRATION'}
          </button>
        </form>
      </section>
      <Footer />
    </div>
  )
}
