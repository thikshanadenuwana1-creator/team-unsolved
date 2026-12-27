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

  const sectionStyle = {
    maxWidth: 850,
    width: "100%",
    boxSizing: "border-box",
    margin: "28px auto",
    padding: "28px 20px",
    borderRadius: 25,
    background:
      "linear-gradient(135deg, rgba(225,239,255,0.88), rgba(226,218,255,0.88))",
    border: "1px solid rgba(126,151,220,0.4)",
    boxShadow: "0 12px 35px rgba(72,83,160,0.16)",
    backdropFilter: "blur(14px)",
    WebkitBackdropFilter: "blur(14px)",
    textAlign: "center",
  };

  const headingStyle = {
    color: "#443477",
    fontSize: 25,
    fontWeight: 900,
    letterSpacing: 1.5,
    marginBottom: 20,
    fontFamily: "'Trebuchet MS', 'Segoe UI', sans-serif",
  };

  const buttonStyle = {
    border: "none",
    borderRadius: 30,
    padding: "14px 25px",
    margin: 7,
    color: "#fff",
    fontWeight: 900,
    fontSize: 14,
    letterSpacing: 0.5,
    background: "linear-gradient(110deg, #527fe0, #8063cf, #a16bc9)",
    boxShadow: "0 7px 20px rgba(86,91,180,0.28)",
    cursor: "pointer",
  };

  const inputStyle = {
    display: "block",
    width: "100%",
    maxWidth: 400,
    boxSizing: "border-box",
    padding: 14,
    margin: "16px auto",
    borderRadius: 13,
    border: "1px solid #aebfea",
    background: "rgba(255,255,255,0.82)",
    color: "#40366f",
    fontSize: 15,
    fontFamily: "'Trebuchet MS', sans-serif",
  };

  return (
    <main
      className="home-page"
      style={{
        position: "relative",
        zIndex: 1,
        minHeight: "100vh",
        padding: "25px 15px 50px",
        color: "#40366f",
        fontFamily: "'Trebuchet MS', 'Segoe UI', sans-serif",
      }}
    >
      {/* HERO */}
      <section
        style={{
          maxWidth: 950,
          boxSizing: "border-box",
          margin: "10px auto 35px",
          padding: "40px 18px",
          borderRadius: 32,
          textAlign: "center",
          background:
            "linear-gradient(135deg, rgba(190,222,255,0.88), rgba(213,200,255,0.88), rgba(194,224,255,0.88))",
          border: "1px solid rgba(255,255,255,0.8)",
          boxShadow: "0 16px 42px rgba(76,91,170,0.2)",
          backdropFilter: "blur(14px)",
        }}
      >
        <img
          src="https://qu.ax/EFjAc.jpg"
          alt="TEAM UNSOLVED logo"
          style={{
            display: "block",
            width: "min(250px, 70vw)",
            height: 250,
            objectFit: "contain",
            margin: "0 auto 10px",
            filter: "drop-shadow(0 9px 14px rgba(57,63,120,0.25))",
          }}
        />

        <img
          src="https://qu.ax/N5UEv.jpg"
          alt="TEAM UNSOLVED logo"
          style={{
            display: "block",
            width: "min(380px, 90vw)",
            maxHeight: 150,
            objectFit: "contain",
            margin: "0 auto 20px",
            filter: "drop-shadow(0 6px 12px rgba(57,63,120,0.2))",
          }}
        />

        <h1
          style={{
            color: "#352765",
            fontSize: "clamp(30px, 7vw, 52px)",
            fontWeight: 1000,
            letterSpacing: 2,
            margin: "15px 0",
            textShadow: "0 3px 12px rgba(255,255,255,0.75)",
          }}
        >
          TEAM UNSOLVED 🤍
        </h1>

        <p
          style={{
            color: "#493b80",
            fontSize: "clamp(14px, 3vw, 19px)",
            fontWeight: 900,
            lineHeight: 1.8,
            margin: "15px 0",
          }}
        >
          wяι†ε yσυя ѕ†σяу wι†н υѕ ,
          "†εαм υηѕℓσvε∂ !
        </p>

        <p
          style={{
            color: "#554a91",
            fontSize: 16,
            fontWeight: 800,
          }}
        >
          Established 2027
        </p>

        <Link
          to="/register"
          style={{
            display: "inline-block",
            marginTop: 17,
            padding: "16px 32px",
            borderRadius: 35,
            textDecoration: "none",
            color: "#fff",
            fontWeight: 900,
            letterSpacing: 1,
            background: "linear-gradient(110deg, #4f78d9, #8060cc, #a06bc9)",
            boxShadow: "0 8px 24px rgba(77,81,170,0.32)",
          }}
        >
          JOIN TEAM UNSOLVED
        </Link>
      </section>

      {/* RULES */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>TEAM RULES</h2>

        <button
          style={buttonStyle}
          onClick={() => setShowRules(!showRules)}
        >
          {showRules ? "HIDE RULES" : "VIEW RULES"}
        </button>

        {showRules && (
          <div
            style={{
              marginTop: 22,
              padding: 18,
              borderRadius: 18,
              background: "rgba(199,213,255,0.55)",
              textAlign: "left",
            }}
          >
            <h3 style={{ color: "#443477", textAlign: "center" }}>
              Team Unsolved 🤍! 🗣️!
            </h3>

            {rules.map((rule, index) => (
              <p
                key={index}
                style={{
                  padding: "10px 7px",
                  color: "#443b70",
                  lineHeight: 1.8,
                  fontWeight: 700,
                  borderBottom: "1px solid rgba(100,110,180,0.2)",
                }}
              >
                {rule}
              </p>
            ))}

            <h3 style={{ marginTop: 22, textAlign: "center", color: "#55418f" }}>
              WELCOME
            </h3>

            <h3 style={{ textAlign: "center", color: "#443477" }}>
              TEAM UNSOLVED 🤍!
            </h3>

            <p style={{ textAlign: "center" }}>[___________]</p>
          </div>
        )}
      </section>

      {/* TIKTOK BIO */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>TIKTOK BIO</h2>

        <p
          style={{
            padding: 16,
            borderRadius: 15,
            background: "rgba(196,210,255,0.55)",
            color: "#443477",
            fontWeight: 900,
            fontSize: 21,
          }}
        >
          {bio}
        </p>

        <button style={buttonStyle} onClick={copyBio}>
          {copied ? "COPIED SUCCESSFULLY!" : "COPY TIKTOK BIO"}
        </button>
      </section>

      {/* INSHOT */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>INSHOT MOD</h2>

        <button
          style={buttonStyle}
          onClick={() => setShowInshot(!showInshot)}
        >
          {showInshot ? "HIDE DOWNLOAD" : "VIEW DOWNLOAD"}
        </button>

        {showInshot && (
          <div style={{ marginTop: 18 }}>
            <p>Download TEAM UNSOLVED recommended InShot MOD.</p>

            <a
              href="https://www.mediafire.com/file/y1b8g97s52wev4k/InShot_2.123.1487.zip/file"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block",
                marginTop: 12,
                padding: 14,
                borderRadius: 25,
                background: "#7560c5",
                color: "white",
                textDecoration: "none",
                fontWeight: 900,
              }}
            >
              OPEN INSHOT MOD DOWNLOAD
            </a>
          </div>
        )}
      </section>

      {/* LOGO REQUEST */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>REQUEST YOUR TEAM LOGO</h2>

        <p style={{ fontWeight: 600 }}>
          Enter your details to request your official TEAM UNSOLVED logo.
        </p>

        <input
          type="text"
          placeholder="Admin Name"
          value={adminName}
          onChange={(e) => setAdminName(e.target.value)}
          style={inputStyle}
        />

        <input
          type="text"
          placeholder="Logo Name"
          value={logoName}
          onChange={(e) => setLogoName(e.target.value)}
          style={inputStyle}
        />

        <p style={{ marginBottom: 15, fontWeight: 800 }}>
          Choose a WhatsApp Logo Admin:
        </p>

        <button
          disabled={!canRequestLogo}
          onClick={() => openWhatsApp("94763268455")}
          style={{
            ...buttonStyle,
            opacity: canRequestLogo ? 1 : 0.45,
          }}
        >
          WHATSAPP ADMIN 1
        </button>

        <button
          disabled={!canRequestLogo}
          onClick={() => openWhatsApp("94701344952")}
          style={{
            ...buttonStyle,
            opacity: canRequestLogo ? 1 : 0.45,
          }}
        >
          WHATSAPP ADMIN 2
        </button>

        <p style={{ marginTop: 15, fontSize: 13 }}>
          Your logo will be created by a TEAM UNSOLVED Logo Admin.
        </p>
      </section>

      {/* OUR TEAM */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>OUR TEAM</h2>

        {profileMessage && <p>{profileMessage}</p>}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
            gap: 18,
            marginTop: 20,
          }}
        >
          {profiles.map((profile, index) => (
            <article
              key={`${profile.display_name}-${index}`}
              style={{
                padding: 20,
                border: "1px solid rgba(130,145,215,0.4)",
                borderRadius: 20,
                background:
                  "linear-gradient(145deg, rgba(228,239,255,0.95), rgba(218,210,255,0.9))",
                textAlign: "center",
                boxShadow: "0 8px 22px rgba(90,100,170,0.14)",
              }}
            >
              {profile.logo_url && (
                <img
                  src={profile.logo_url}
                  alt={`${profile.display_name} logo`}
                  style={{
                    width: 115,
                    height: 115,
                    objectFit: "contain",
                    marginBottom: 12,
                  }}
                />
              )}

              <h3 style={{ color: "#443477", fontWeight: 900 }}>
                {profile.display_name}
              </h3>

              <p style={{ marginTop: 8, fontWeight: 900, color: "#7160b2" }}>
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
