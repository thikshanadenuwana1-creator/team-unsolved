import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase.js'
import Footer from '../components/Footer.jsx'
import Watermark from '../components/Watermark.jsx'

const EMBLEM_URL = 'https://qu.ax/EFjAc'
const WORDMARK_URL = 'https://qu.ax/N5UEv'
const SLOGAN_LINE1 = 'wяι†ε yσυя ѕ†σяу wι†н υѕ ,'
const SLOGAN_LINE2 = '\u2020εαμ υηѕℓσνε∂ !' // †εαμ υηѕℓσνε∂ !
const TIKTOK_BIO = '\ud835\udc31\ud835\udc1e\ud835\udc1a\ud835\udc26 \ud835\udc2e\ud835\udc27\ud835\udc2c\ud835\udc28\ud835\udc25\ud835\udc2f\ud835\udc1e\ud835\udc1d \ud83e\udd0d!' // 𝐓𝐄𝐀𝐌 𝐔𝐍𝐒𝐎𝐋𝐕𝐄𝐃 🤍!
const INSHOT_URL = 'https://www.mediafire.com/file/y1b8g97s52wev4k/InShot_2.123.1487.zip/file'

const RULES = [
  {
    en: 'No disrespect or insulting any member of our team or another team. \u274c',
    si: '\ud83e\ude78Team එකෙක්ට හෝ වෙනත් Team එකකටට Diss කරන්න බැ! \u274c',
  },
  {
    en: 'Using the Team Logo and Team Name is compulsory.',
    si: '\ud83e\ude78Team එකෙ Logo එකයි Name එකයි \u0dafාගන්න \u0d85නිවාරෙන්!',
  },
  {
    en: 'Bot Use is not allowed. \u274c',
    si: '\u2764\u200d\ud83e\ude79 Bot Use බැ \u274c',
  },
  {
    en: 'Members who are not in the Main Group must join.',
    si: '\u2764\u200d\ud83e\ude79 Main Group එකෙ \u0db1\u0dd0ත\u0dd2 \u0d85\u0dba Add \u0dc0\u0dd9න්න',
  },
  {
    en: 'ONLY CALM VIBE!',
    si: '\u2764\u200d\ud83e\ude79 ONLY CALM VIBE !',
  },
  {
    en: 'We are not just friends; we are like brothers and sisters. Have fun together. \ud83d\ude38\ud83d\udc97',
    si: '\u2764\u200d\ud83e\ude79 \u0dbaා\u0dc0ු\u0dc0\u0d94 \u0dc0\u0d9c\u0dd9 \u0db1\u0dd9ව\u0dd9\u0dba\u0dd2, \u0dc3හ\u0dddදර\u0dc0\u0dbb\u0dd4 \u0dc0\u0d9c\u0dd9 \u0d89\u0db1\u0dcaන \u0d86තල\u0dca \u0d91ක\u0d9a\u0d9a \u0dc0\u0dd0\u0da9\u0d9a\u0dca \u0dafා\u0d9c\u0dd9න..\ud83d\ude38\ud83d\udc97',
  },
]

export default function Home() {
  const [rulesOpen, setRulesOpen] = useState(false)
  const [leaders, setLeaders] = useState([])
  const [members, setMembers] = useState([])
  const [copied, setCopied] = useState(false)
  const [inshotOpen, setInshotOpen] = useState(false)
  const [profilesError, setProfilesError] = useState(false)

  useEffect(() => {
    async function loadProfiles() {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('published', true)
      if (error) {
        setProfilesError(true)
        return
      }
      setLeaders((data || []).filter((p) => p.role === 'leader'))
      setMembers((data || []).filter((p) => p.role === 'member'))
    }
    loadProfiles()
  }, [])

  const copyBio = async () => {
    try {
      await navigator.clipboard.writeText(TIKTOK_BIO)
    } catch {
      // Fallback for older mobile browsers
      const ta = document.createElement('textarea')
      ta.value = TIKTOK_BIO
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <div className="page">
      {/* 2. Welcome heading — English only, no Sinhala subtitle */}
      <section className="hero">
        <p className="hero__kicker">EST. 2027</p>
        <h1 className="hero__title">WELCOME TO<br />TEAM UNSOLVED</h1>

        {/* 3. Team emblem */}
        <div className="hero__emblem-wrap">
          <img className="hero__emblem" src={EMBLEM_URL} alt="TEAM UNSOLVED Emblem" loading="eager" />
        </div>

        {/* 4. Team wordmark */}
        <div className="hero__wordmark-wrap">
          <img className="hero__wordmark" src={WORDMARK_URL} alt="TEAM UNSOLVED" loading="eager" />
        </div>

        {/* 5. Slogan — exact special characters preserved */}
        <div className="hero__slogan">
          <p className="hero__slogan-line">{SLOGAN_LINE1}</p>
          <p className="hero__slogan-line hero__slogan-line--accent">&ldquo;{SLOGAN_LINE2}&rdquo;</p>
        </div>

        {/* 6 + 7. Main buttons */}
        <div className="hero__actions">
          <Link to="/register" className="btn btn--primary">
            REGISTRATION
            <span className="btn__sinhala">\u0dbd\u0dd2\u0dba\u0db1\u0dd0\u0db8 ක\u0dbb\u0db1\u0dca\u0db1</span>
          </Link>
          <button
            className="btn btn--ghost"
            onClick={() => setRulesOpen((o) => !o)}
            aria-expanded={rulesOpen}
          >
            TEAM RULES
            <span className="btn__sinhala">\u0d9a\u0dab\u0dca\u0da9\u0dcf\u0dba\u0db8\u0dd9\u0da9 \u0db1\u0dd3\u0dad\u0dd2</span>
          </button>
        </div>
      </section>

      {/* 10. TEAM RULES — collapsible */}
      <section id="rules" className={`rules ${rulesOpen ? 'rules--open' : ''}`}>
        <div className="rules__inner">
          <h2 className="section__title">TEAM RULES</h2>
          <p className="section__sinhala">\u0d9a\u0dab\u0dca\u0da9\u0dcf\u0dba\u0db8\u0dda \u0db1\u0dd3\u0dad\u0dd2</p>
          <ol className="rules__list">
            {RULES.map((rule, i) => (
              <li key={i} className="rule-card">
                <span className="rule-card__num">RULE {i + 1}</span>
                <p className="rule-card__en">{rule.en}</p>
                <p className="rule-card__si">{rule.si}</p>
              </li>
            ))}
          </ol>
        </div>
        <Watermark />
      </section>

      {/* 8. LEADERS */}
      <section id="leaders" className="profiles">
        <h2 className="section__title">LEADERS</h2>
        <p className="section__sinhala">නායකයින්</p>
        {profilesError ? (
          <p className="profiles__empty">Profiles could not be loaded right now.</p>
        ) : leaders.length === 0 ? (
          <p className="profiles__empty">No official Leaders published yet.</p>
        ) : (
          <div className="profiles__grid">
            {leaders.map((p) => <ProfileCard key={p.id} profile={p} />)}
          </div>
        )}
        <Watermark />
      </section>

      {/* 9. MEMBERS */}
      <section id="members" className="profiles">
        <h2 className="section__title">MEMBERS</h2>
        <p className="section__sinhala">සාමාජිකයින්</p>
        {profilesError ? (
          <p className="profiles__empty">Profiles could not be loaded right now.</p>
        ) : members.length === 0 ? (
          <p className="profiles__empty">No official Members published yet.</p>
        ) : (
          <div className="profiles__grid">
            {members.map((p) => <ProfileCard key={p.id} profile={p} />)}
          </div>
        )}
        <Watermark />
      </section>

      {/* 11. TikTok Bio */}
      <section id="tiktok" className="tiktok">
        <h2 className="section__title section__title--small">TIKTOK BIO</h2>
        <p className="section__sinhala">මෙය Copy කර ඔබේ TikTok Bio එකට Paste කරන්න</p>
        <div className="tiktok__card">
          <p className="tiktok__text">{TIKTOK_BIO}</p>
          <button className="btn btn--primary btn--small" onClick={copyBio}>
            {copied ? 'COPIED! \u2713' : 'COPY'}
          </button>
          {copied && <p className="tiktok__copied">Copied to clipboard! \u2705</p>}
        </div>
        <Watermark />
      </section>

      {/* 12. INSHOT MOD */}
      <section className="inshot">
        <h2 className="section__title section__title--small">INSHOT MOD</h2>
        {!inshotOpen ? (
          <button className="btn btn--ghost" onClick={() => setInshotOpen(true)}>
            REVEAL DOWNLOAD LINK {'\u2193'}
            <span className="btn__sinhala">බාගත කිරීමේ Link එක පෙන්වන්න</span>
          </button>
        ) : (
          <div className="inshot__reveal">
            <p className="inshot__url">{INSHOT_URL}</p>
            <a className="btn btn--primary" href={INSHOT_URL} target="_blank" rel="noopener noreferrer">
              OPEN / DOWNLOAD
              <span className="btn__sinhala">MediaFire එකෙන් ලේසියෙන් බාගන්න</span>
            </a>
          </div>
        )}
        <Watermark />
      </section>

      {/* 13. Footer */}
      <Footer />
    </div>
  )
}

function ProfileCard({ profile }) {
  return (
    <article className="profile-card">
      {profile.logo_url ? (
        <img className="profile-card__logo" src={profile.logo_url} alt={`${profile.display_name} logo`} loading="lazy" />
      ) : (
        <div className="profile-card__logo profile-card__logo--empty">TU</div>
      )}
      <h3 className="profile-card__name">{profile.display_name}</h3>
      {profile.public_note && <p className="profile-card__note">{profile.public_note}</p>}
    </article>
  )
}
