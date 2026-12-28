
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function Home() {
  const [showRules, setShowRules] = useState(false);
  const [showInshot, setShowInshot] = useState(false);
  const [profiles, setProfiles] = useState([]);
  const [profileMessage, setProfileMessage] = useState(
    "Loading team profiles..."
  );

  const rules = [
    "🩸 Team එකේ කෙනෙක්ට හෝ වෙනත් Team එකකට Diss කරන්න බෑ !❌",
    "💋 Team එකේ Logo එකයි Name එකයි දාගන්න ඕනි අනිවාරෙන් !",
    "🩸 Bot Use බෑ ❌",
    "❤️‍🩹 Main Group එකේ නැති අය Add වෙන්න",
    "❤️‍🩹 ONLY CALM VIBE !",
    "💋 යාළුවෝ වගේ නෙවෙයි, සහෝදරවරු වගේ ඉන්න ආතල් එකේ වැඩක් දාගෙන..😸💗",
  ];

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
    fontSize: 23,
    fontWeight: 900,
    letterSpacing: 1,
    marginBottom: 20,
  };

  const buttonStyle = {
    border: "none",
    borderRadius: 30,
    padding: "13px 23px",
    margin: 7,
    color: "#fff",
    fontWeight: 900,
    fontSize: 13,
    letterSpacing: 0.5,
    background: "linear-gradient(110deg, #527fe0, #8063cf, #a16bc9)",
    boxShadow: "0 7px 20px rgba(86,91,180,0.28)",
    cursor: "pointer",
  };

  const photoStyle = {
    width: "100%",
    height: 230,
    objectFit: "cover",
    borderRadius: 17,
    display: "block",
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
          alt="TEAM UNSOLVED wordmark"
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
          𝐓𝐄𝐀𝐌 𝐔𝐍𝐒𝐎𝐋𝐕𝐄𝐃 🤍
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

        <p style={{ color: "#554a91", fontSize: 16, fontWeight: 800 }}>
          Established 2027
        </p>
      </section>

      {/* OUR STORY */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>𝐎𝐔𝐑 𝐒𝐓𝐎𝐑𝐘</h2>

        <p style={{ lineHeight: 1.9, fontSize: 15, color: "#514477" }}>
          We paused, we missed it, we came back. Now we are here again,
          with new voices and the same soft heart, turning quiet feelings
          into words.
        </p>

        <p
          style={{
            marginTop: 15,
            lineHeight: 1.9,
            fontSize: 14,
            color: "#514477",
          }}
        >
          We are a team of Sri Lankan TikTok page admins. We post calm,
          sad, soft-vibe Sinhala quote videos, made to touch the heart.
        </p>
      </section>

      {/* OUR TEAM */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>𝐎𝐔𝐑 𝐓𝐄𝐀𝐌</h2>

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
                {profile.role === "leader" ? "TEAM LEADER" : "TEAM MEMBER"}
              </p>

              {profile.public_note && (
                <p style={{ marginTop: 10 }}>{profile.public_note}</p>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* TEAM RULES */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>𝐓𝐄𝐀𝐌 𝐑𝐔𝐋𝐄𝐒</h2>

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

      {/* REGISTRATION */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>𝐉𝐎𝐈𝐍 𝐎𝐔𝐑 𝐓𝐄𝐀𝐌</h2>

        <p style={{ lineHeight: 1.8, fontSize: 15 }}>
          Become a part of TEAM UNSOLVED and create meaningful content
          together.
        </p>

        <Link
          to="/register"
          style={{
            display: "inline-block",
            marginTop: 18,
            padding: "14px 28px",
            borderRadius: 30,
            textDecoration: "none",
            color: "#fff",
            fontWeight: 900,
            background: "linear-gradient(110deg, #4f78d9, #8060cc, #a06bc9)",
            boxShadow: "0 8px 24px rgba(77,81,170,0.32)",
          }}
        >
          REGISTER NOW
        </Link>
      </section>

      {/* OUR WORK */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>𝐎𝐔𝐑 𝐖𝐎𝐑𝐊</h2>

        <p style={{ lineHeight: 1.8, marginBottom: 20 }}>
          A collection of our team's creative moments and work.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 15,
          }}
        >
          <img
            src="https://qu.ax/Csdsj"
            alt="TEAM UNSOLVED work 1"
            style={photoStyle}
            loading="lazy"
          />

          <img
            src="https://qu.ax/eIJ1t"
            alt="TEAM UNSOLVED work 2"
            style={photoStyle}
            loading="lazy"
          />

          <img
            src="https://tmpfiles.org/dl/wwAF8sLjJie3/media_1798431648565.jpg"
            alt="TEAM UNSOLVED work 3"
            style={photoStyle}
            loading="lazy"
          />
        </div>
      </section>

      {/* WHAT YOU GET */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>𝐖𝐇𝐀𝐓 𝐘𝐎𝐔 𝐆𝐄𝐓</h2>

        <div style={{ textAlign: "left", lineHeight: 2, fontSize: 15 }}>
          <p>🤍 A friendly and creative team community.</p>
          <p>✨ A place to share your ideas and creativity.</p>
          <p>🎬 Opportunities to create calm-vibe content together.</p>
          <p>💜 Support and teamwork with other content creators.</p>
          <p>🌙 A chance to grow with TEAM UNSOLVED.</p>
        </div>

        {/* INSHOT MOD - INSIDE WHAT YOU GET */}
        <div style={{ marginTop: 22 }}>
          <button
            style={{
              ...buttonStyle,
              padding: "9px 18px",
              fontSize: 12,
              margin: 0,
            }}
            onClick={() => setShowInshot(!showInshot)}
          >
            {showInshot ? "HIDE INSHOT MOD" : "GET INSHOT MOD"}
          </button>

          {showInshot && (
            <div
              style={{
                marginTop: 16,
                padding: 16,
                borderRadius: 16,
                background: "rgba(196,210,255,0.55)",
              }}
            >
              <h3 style={{ color: "#443477", fontSize: 17 }}>
                INSHOT MOD DOWNLOAD
              </h3>

              <p style={{ marginTop: 10, lineHeight: 1.8, fontSize: 14 }}>
                Download TEAM UNSOLVED recommended InShot MOD.
              </p>

              <a
                href="https://www.mediafire.com/file/y1b8g97s52wev4k/InShot_2.123.1487.zip/file"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  marginTop: 12,
                  padding: "11px 19px",
                  borderRadius: 25,
                  background: "#7560c5",
                  color: "white",
                  textDecoration: "none",
                  fontWeight: 900,
                  fontSize: 13,
                }}
              >
                DOWNLOAD INSHOT MOD
              </a>
            </div>
          )}
        </div>
      </section>

      {/* TEAM ACTIVITY */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>𝐓𝐄𝐀𝐌 𝐀𝐂𝐓𝐈𝐕𝐈𝐓𝐘 & 𝐔𝐏𝐃𝐀𝐓𝐄𝐒</h2>

        <p style={{ lineHeight: 1.8, fontSize: 14 }}>
          Team activities, announcements and new updates will be shared here.
        </p>

        <p style={{ marginTop: 12, color: "#7560b2", fontWeight: 800 }}>
          Stay connected with TEAM UNSOLVED!
        </p>
      </section>

      {/* FAQ */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>𝐅𝐀𝐐</h2>

        <div style={{ textAlign: "left", lineHeight: 1.8 }}>
          <h3 style={{ color: "#443477", fontSize: 16 }}>
            How can I join TEAM UNSOLVED?
          </h3>
          <p style={{ marginBottom: 17, fontSize: 14 }}>
            Visit the Registration page and submit your application.
          </p>

          <h3 style={{ color: "#443477", fontSize: 16 }}>
            How can I become a team leader?
          </h3>
          <p style={{ marginBottom: 17, fontSize: 14 }}>
            Select your preferred leadership role when completing the
            registration form.
          </p>

          <h3 style={{ color: "#443477", fontSize: 16 }}>
            Where can I see team members?
          </h3>
          <p style={{ fontSize: 14 }}>
            Approved and published team profiles appear in the Our Team
            section.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>𝐂𝐎𝐍𝐓𝐀𝐂𝐓 𝐔𝐒</h2>

        <p style={{ marginBottom: 12 }}>
          Have a question? Get in touch with TEAM UNSOLVED.
        </p>

        <p style={{ margin: "12px 0" }}>
          <strong>Email:</strong>{" "}
          <a
            href="mailto:thikshanadenuwan724@gmail.com"
            style={{ color: "#5947a0" }}
          >
            thikshanadenuwan724@gmail.com
          </a>
        </p>

        <a
          href="https://wa.me/94765896422"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block",
            marginTop: 12,
            padding: "12px 22px",
            borderRadius: 25,
            background: "#7560c5",
            color: "white",
            textDecoration: "none",
            fontWeight: 900,
          }}
        >
          CONTACT ON WHATSAPP
        </a>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          maxWidth: 850,
          margin: "35px auto 0",
          padding: "25px 15px",
          textAlign: "center",
          color: "#514477",
          borderTop: "1px solid rgba(126,151,220,0.35)",
          lineHeight: 2,
        }}
      >
        <h3 style={{ fontSize: 18, fontWeight: 900 }}>
          𝐓𝐄𝐀𝐌 𝐔𝐍𝐒𝐎𝐋𝐕𝐄𝐃 🤍
        </h3>

        <p>© 2027 TEAM UNSOLVED</p>
        <p>© All Rights Reserved</p>
        <p style={{ fontWeight: 900 }}>𝕯𝖊𝖓𝖚 🩷!</p>
      </footer>
    </main>
  );
}
