
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function Home() {
  const [showRules, setShowRules] = useState(false);
  const [showInshot, setShowInshot] = useState(false);
  const [copied, setCopied] = useState(false);

  const [profiles, setProfiles] = useState([]);
  const [profileMessage, setProfileMessage] = useState(
    "Loading team profiles..."
  );

  const [adminName, setAdminName] = useState("");
  const [logoName, setLogoName] = useState("");

  const rules = [
    "🩸 Team එකේ කෙනෙක්ට හෝ වෙනත් Team එකකට Diss කරන්න බෑ !❌",
    "💋 Team එකේ Logo එකයි Name එකයි දාගන්න ඕනි අනිවාරෙන් !",
    "🩸 Bot Use බෑ ❌",
    "❤️‍🩹 Main Group එකේ නැති අය Add වෙන්න",
    "❤️‍🩹 ONLY CALM VIBE !",
    "💋 යාළුවෝ වගේ නෙවෙයි, සහෝදරවරු වගේ ඉන්න ආතල් එකේ වැඩක් දාගෙන..😸💗",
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

  const canRequestLogo =
    adminName.trim().length > 0 &&
    logoName.trim().length > 0;

  const logoMessage = `Hello TEAM UNSOLVED Logo Admin,

Admin Name: ${adminName.trim()}
Logo Name: ${logoName.trim()}

Please create my TEAM UNSOLVED logo.

Thank you!`;

  function openWhatsApp(number) {
    if (!canRequestLogo) return;

    const url = `https://wa.me/${number}?text=${encodeURIComponent(logoMessage)}`;

    window.open(url, "_blank");
  }

  return (
    <main className="home-page">

      {/* HERO SECTION */}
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

      {/* TEAM RULES */}
      <section className="home-section">

        <h2>TEAM RULES</h2>

        <button onClick={() => setShowRules(!showRules)}>
          {showRules ? "Hide Rules" : "View Rules"}
        </button>

        {showRules && (
          <div className="rules-list">

            <h3>Team Unsolved 🤍! 🗣️!</h3>

            {rules.map((rule, index) => (
              <p key={index}>
                {rule}
              </p>
            ))}

            <h3 style={{ marginTop: 20 }}>
              WELCOME
            </h3>

            <h3>TEAM UNSOLVED 🤍!</h3>

            <p>[___________]</p>

          </div>
        )}

      </section>

      {/* TIKTOK BIO */}
      <section className="home-section">

        <h2>TIKTOK BIO</h2>

        <p className="bio-text">{bio}</p>

        <button onClick={copyBio}>
          {copied ? "Copied Successfully!" : "Copy TikTok Bio"}
        </button>

      </section>

      {/* INSHOT DOWNLOAD */}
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

      {/* LOGO REQUEST */}
      <section className="home-section">

        <h2>REQUEST YOUR TEAM LOGO</h2>

        <p>
          Enter your details to request your official TEAM UNSOLVED logo.
        </p>

        <input
          type="text"
          placeholder="Admin Name"
          value={adminName}
          onChange={(e) => setAdminName(e.target.value)}
          style={{
            display: "block",
            width: "100%",
            maxWidth: 400,
            padding: 13,
            margin: "18px auto",
          }}
        />

        <input
          type="text"
          placeholder="Logo Name"
          value={logoName}
          onChange={(e) => setLogoName(e.target.value)}
          style={{
            display: "block",
            width: "100%",
            maxWidth: 400,
            padding: 13,
            margin: "18px auto",
          }}
        />

        <p style={{ marginBottom: 15 }}>
          Choose a WhatsApp Logo Admin:
        </p>

        <button
          disabled={!canRequestLogo}
          onClick={() => openWhatsApp("94763268455")}
          style={{
            margin: 6,
            opacity: canRequestLogo ? 1 : 0.45,
          }}
        >
          WhatsApp Admin 1
        </button>

        <button
          disabled={!canRequestLogo}
          onClick={() => openWhatsApp("94701344952")}
          style={{
            margin: 6,
            opacity: canRequestLogo ? 1 : 0.45,
          }}
        >
          WhatsApp Admin 2
        </button>

        <p style={{ marginTop: 15, fontSize: 13 }}>
          Your logo will be created by a TEAM UNSOLVED Logo Admin.
        </p>

      </section>

      {/* OUR TEAM */}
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
                {profile.role === "leader"
                  ? "TEAM LEADER"
                  : "TEAM MEMBER"}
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
