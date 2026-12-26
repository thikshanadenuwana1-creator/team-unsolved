
import { useState } from "react";

export default function Home() {
  const [showRules, setShowRules] = useState(false);
  const [showInshot, setShowInshot] = useState(false);
  const [copied, setCopied] = useState(false);

  const rules = [
    "Disrespect Prohibited",
    "Use Official TEAM UNSOLVED Logo and Name",
    "No Bot Use",
    "Join Main Group",
    "Keep a Calm Vibe",
    "Treat Each Other Like Siblings",
  ];

  const bio = "𝐓𝐄𝐀𝐌 𝐔𝐍𝐒𝐎𝐋𝐕𝐄𝐃 🤍!";

  async function copyBio() {
    try {
      await navigator.clipboard.writeText(bio);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
      alert("Please copy the bio manually: " + bio);
    }
  }

  return (
    <main className="home-page">
      <section className="hero">
        <img
          src="https://qu.ax/EFjAc"
          alt="TEAM UNSOLVED Emblem"
          className="team-emblem"
        />

        <img
          src="https://qu.ax/N5UEv"
          alt="TEAM UNSOLVED Wordmark"
          className="team-wordmark"
        />

        <h1>TEAM UNSOLVED 🤍</h1>

        <p className="slogan">
          wяι†ε yσυя ѕ†σяу wι†н υѕ ,
          "†εαм υηѕℓσvε∂ !
        </p>

        <p>Established 2027</p>

        <a href="/register" className="join-button">
          JOIN TEAM UNSOLVED
        </a>
      </section>

      <section className="home-section">
        <h2>TEAM RULES</h2>

        <button onClick={() => setShowRules(!showRules)}>
          {showRules ? "Hide Rules" : "View Rules"}
        </button>

        {showRules && (
          <div className="rules-list">
            {rules.map((rule, index) => (
              <p key={index}>
                {index + 1}. {rule}
              </p>
            ))}
          </div>
        )}
      </section>

      <section className="home-section">
        <h2>TIKTOK BIO</h2>

        <p className="bio-text">{bio}</p>

        <button onClick={copyBio}>
          {copied ? "Copied Successfully!" : "Copy TikTok Bio"}
        </button>
      </section>

      <section className="home-section">
        <h2>INSHOT MOD</h2>

        <button onClick={() => setShowInshot(!showInshot)}>
          {showInshot ? "Hide Download" : "View Download"}
        </button>

        {showInshot && (
          <div className="inshot-content">
            <p>Download TEAM UNSOLVED recommended InShot MOD.</p>

            <a
              href="https://www.mediafire.com/file/y1b8g97s52wev4k/InShot_2.123.1487.zip/file"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open InShot MOD Download
            </a>
          </div>
        )}
      </section>

      <section className="home-section">
        <h2>OUR TEAM</h2>
        <p>Official Leaders and Members profiles will appear here.</p>
      </section>
    </main>
  );
}
