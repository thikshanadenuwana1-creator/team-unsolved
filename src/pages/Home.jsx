
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function Home() {
  const [showRules, setShowRules] = useState(false);
  const [showInshot, setShowInshot] = useState(false);
  const [copied, setCopied] = useState(false);
  const [profiles, setProfiles] = useState([]);
  const [profileMessage, setProfileMessage] = useState("Loading team profiles...");

  const rules = [
    "Disrespect Prohibited",
    "Use Official TEAM UNSOLVED Logo and Name",
    "No Bot Use",
    "Join Main Group",
    "Keep a Calm Vibe",
    "Treat Each Other Like Siblings",
  ];

  const bio = "𝐓𝐄𝐀𝐌 𝐔𝐍𝐒𝐎𝐋𝐕𝐄𝐃 🤍!";

  useEffect(() => {
    async function loadProfiles() {
      const { data, error } = await supabase
        .from("profiles")
        .select("display_name, role, logo_url, public_note")
        .eq("published", true)
        .order("display_name", { ascending: true });

      if (error) {
        setProfileMessage("Unable to load team profiles.");
        return;
      }

      setProfiles(data || []);
      setProfileMessage(
        data && data.length > 0
          ? ""
          : "No team profiles have been published yet."
      );
    }

    loadProfiles();
  }, []);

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

        <Link to="/register" className="join-button">
          JOIN TEAM UNSOLVED
        </Link>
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

        {profileMessage && <p>{profileMessage}</p>}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 18,
            marginTop: 20,
          }}
        >
          {profiles.map((profile, index) => (
            <article
              key={`${profile.display_name}-${index}`}
              style={{
                padding: 18,
                border: "1px solid #dec8ee",
                borderRadius: 16,
                background: "white",
                textAlign: "center",
              }}
            >
              {profile.logo_url && (
                <img
                  src={profile.logo_url}
                  alt={`${profile.display_name} logo`}
                  style={{
                    width: 110,
                    height: 110,
                    objectFit: "contain",
                    marginBottom: 12,
                  }}
                />
              )}

              <h3>{profile.display_name}</h3>

              <p style={{ marginTop: 8, fontWeight: "bold" }}>
                {profile.role === "leader" ? "TEAM LEADER" : "TEAM MEMBER"}
              </p>

              {profile.public_note && (
                <p style={{ marginTop: 10 }}>
                  {profile.public_note}
                </p>
              )}
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
