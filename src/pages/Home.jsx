
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";

import teamLogo from "../assets/team_unsolved_mandala.png";
import teamMandala from "../assets/team_unsolved_mandala_full.png";
import teamName from "../assets/team_unsolved_wordmark.png";

export default function Home() {
  const [showRules, setShowRules] = useState(false);
  const [showInshot, setShowInshot] = useState(false);
  const [profiles, setProfiles] = useState([]);
  const [profileMessage, setProfileMessage] = useState("Loading team profiles...");
  const [activeRole, setActiveRole] = useState("team_leader");
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef({ context: null, master: null, timer: null });

  const rules = [
    "🩸 Team එකේ කෙනෙක්ට හෝ වෙනත් Team එකකට Diss කරන්න බෑ !❌",
    "💋 Team එකේ Logo එකයි Name එකයි දාගන්න ඕනි අනිවාරෙන් !",
    "🩸 Bot Use බෑ ❌",
    "❤️‍🩹 Main Group එකේ නැති අය Add වෙන්න",
    "❤️‍🩹 ONLY CALM VIBE !",
    "💋 යාළුවෝ වගේ නෙවෙයි, සහෝදරවරු වගේ ඉන්න ආතල් එකේ වැඩක් දාගෙන..😸💗",
  ];

  const roleTabs = [
    { value: "team_leader", label: "TEAM LEADER" },
    { value: "ac_leader", label: "AC LEADER" },
    { value: "co_leader", label: "CO LEADER" },
    { value: "member", label: "MEMBER" },
  ];

  function normalizeRole(role) {
    if (role === "leader") return "team_leader";
    return role;
  }

  useEffect(() => {
    let active = true;

    async function loadProfiles() {
      const { data, error } = await supabase
        .from("profiles")
        .select("display_name, role, logo_url, public_note")
        .eq("published", true)
        .order("display_name", { ascending: true });

      if (!active) return;

      if (error) {
        setProfileMessage("Unable to load team profiles.");
        return;
      }

      const loadedProfiles = data || [];
      setProfiles(loadedProfiles);

      const firstAvailableRole = roleTabs.find((tab) =>
        loadedProfiles.some(
          (profile) => normalizeRole(profile.role) === tab.value
        )
      );

      if (firstAvailableRole) {
        setActiveRole(firstAvailableRole.value);
      }

      setProfileMessage(
        loadedProfiles.length > 0
          ? ""
          : "No team profiles have been published yet."
      );
    }

    loadProfiles();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(".home-page .fade");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("show"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      const audio = audioRef.current;

      if (audio.timer) {
        window.clearInterval(audio.timer);
      }

      if (audio.context && audio.context.state !== "closed") {
        audio.context.close().catch(() => {});
      }
    };
  }, []);

  const sectionStyle = {
    maxWidth: 850,
    width: "100%",
    boxSizing: "border-box",
    margin: "28px auto",
    padding: "26px 20px",
    borderRadius: 24,
    background:
      "linear-gradient(135deg, rgba(20,35,59,0.96), rgba(29,42,70,0.96))",
    border: "1px solid rgba(125,157,210,0.24)",
    boxShadow: "0 12px 30px rgba(0,0,0,0.24)",
    backdropFilter: "blur(14px)",
    WebkitBackdropFilter: "blur(14px)",
    textAlign: "center",
  };

  const headingStyle = {
    color: "#dce7f7",
    fontSize: 22,
    fontWeight: 900,
    letterSpacing: 1,
    margin: "0 0 18px",
  };

  const buttonStyle = {
    border: "none",
    borderRadius: 30,
    padding: "12px 22px",
    margin: 7,
    color: "#fff",
    fontWeight: 900,
    fontSize: 13,
    letterSpacing: 0.4,
    background: "linear-gradient(110deg, #315b91, #4b5f9b, #655b9b)",
    boxShadow: "0 7px 18px rgba(0,0,0,0.28)",
    cursor: "pointer",
  };

  function playChord(context, master, notes) {
    const now = context.currentTime;

    notes.forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();

      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      oscillator.detune.value = (index - 1) * 4;

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.05, now + 3);
      gain.gain.linearRampToValueAtTime(0, now + 8);

      oscillator.connect(gain);
      gain.connect(master);

      oscillator.start(now);
      oscillator.stop(now + 8.2);
    });
  }

  async function toggleVibe() {
    const audio = audioRef.current;

    const chords = [
      [220, 277.18, 329.63],
      [196, 246.94, 293.66],
      [174.61, 220, 261.63],
      [196, 246.94, 329.63],
    ];

    if (!playing) {
      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

      if (!AudioContextClass) return;

      if (!audio.context) {
        audio.context = new AudioContextClass();
        audio.master = audio.context.createGain();
        audio.master.gain.value = 0.9;
        audio.master.connect(audio.context.destination);
      }

      await audio.context.resume();

      let chordIndex = 0;

      playChord(
        audio.context,
        audio.master,
        chords[chordIndex++ % chords.length]
      );

      audio.timer = window.setInterval(() => {
        playChord(
          audio.context,
          audio.master,
          chords[chordIndex++ % chords.length]
        );
      }, 5000);

      setPlaying(true);
    } else {
      if (audio.timer) {
        window.clearInterval(audio.timer);
      }

      audio.timer = null;

      if (audio.context) {
        await audio.context.suspend();
      }

      setPlaying(false);
    }
  }

  const availableRoles = roleTabs.filter((tab) =>
    profiles.some(
      (profile) => normalizeRole(profile.role) === tab.value
    )
  );

  const visibleProfiles = profiles.filter(
    (profile) => normalizeRole(profile.role) === activeRole
  );

  return (
    <main
      className="home-page"
      style={{
        position: "relative",
        zIndex: 1,
        minHeight: "100vh",
        padding: "25px 15px 40px",
        color: "#dce7f7",
        background:
          "linear-gradient(180deg, rgba(7,15,30,0.78), rgba(10,20,39,0.86))",
        fontFamily: "'Trebuchet MS', 'Segoe UI', sans-serif",
      }}
    >
      <style>{`
        .home-page .fade {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 1.2s ease, transform 1.2s ease;
        }

        .home-page .fade.show {
          opacity: 1;
          transform: none;
        }

        .home-page .brand-hero {
          max-width: 950px;
          margin: 8px auto 20px;
          padding: 34px 12px 8px;
          text-align: center;
          background: transparent;
          border: 0;
          box-shadow: none;
        }

        /* TEAM LOGO */
        .home-page .brand-logo {
          display: block;
          position: relative;
          z-index: 5;
          width: min(245px, 68vw);
          height: auto;
          object-fit: contain;
          border-radius: 0;
          margin: 0 auto 8px;
          filter: drop-shadow(0 7px 12px rgba(57,120,220,0.35));
          animation: teamLogoRotate 25s linear infinite;
          background: transparent;
        }

        @keyframes teamLogoRotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        /* TEAM NAME */
        .home-page .brand-name {
          display: block;
          position: relative;
          z-index: 5;
          width: min(320px, 78vw);
          height: auto;
          max-height: 105px;
          object-fit: contain;
          margin: 0 auto 10px;
          background: transparent;
        }

        /* MANDALA */
        .home-page .heart-identity {
          padding: 20px 10px 30px;
          text-align: center;
        }

        .home-page .heart-identity .half {
          position: relative;
          width: min(340px, 80vw);
          aspect-ratio: 1 / 1;
          margin: 0 auto;
        }

        .home-page .heart-identity .halfimg {
          display: block;
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: contain;
          z-index: 1;
          background: transparent;
        }

        .home-page .heart-identity .orbit {
          position: absolute;
          left: -5%;
          top: -10%;
          width: 110%;
          height: 110%;
          overflow: visible;
          z-index: 2;
        }

        .home-page .heart-identity .snake {
          stroke: #8ecbf0;
          stroke-linecap: round;
          stroke-dasharray: 22 200;
          stroke-dashoffset: 22;
          animation: teamSlither 9s ease-in-out infinite;
        }

        .home-page .heart-identity .snake.glow {
          stroke-width: 7;
          opacity: .9;
        }

        .home-page .heart-identity .snake.core {
          stroke: #fff;
          stroke-width: 2.2;
        }

        @keyframes teamSlither {
          0% {
            stroke-dashoffset: 22;
            opacity: 0;
          }
          8% {
            opacity: 1;
          }
          42% {
            stroke-dashoffset: -100;
            opacity: 1;
          }
          50% {
            stroke-dashoffset: -100;
            opacity: 0;
          }
          58% {
            stroke-dashoffset: -100;
            opacity: 0;
          }
          60% {
            opacity: 1;
          }
          92% {
            stroke-dashoffset: 22;
            opacity: 1;
          }
          100% {
            stroke-dashoffset: 22;
            opacity: 0;
          }
        }

        /* EVERY FEELING HAS A STORY */
        .home-page .heart-identity .verse {
          display: block;
          width: fit-content;
          max-width: 95%;
          box-sizing: border-box;
          font-family: Georgia, serif;
          font-style: italic;
          font-size: clamp(1.7rem, 5.8vw, 2.5rem);
          line-height: 1.35;
          margin: -65px auto 0;
          padding: 0;
          color: #f0f8ff;
          background: transparent;
          border: none;
          border-radius: 0;
          text-shadow: 0 0 12px rgba(142, 203, 240, 0.8);
          box-shadow: none;
          position: relative;
          z-index: 3;
        }

        /* CALM SOFT HEARTFELT */
        .home-page .heart-identity .words {
          display: block;
          width: fit-content;
          max-width: 95%;
          box-sizing: border-box;
          margin: 5px auto 0;
          padding: 0;
          font-family: Georgia, serif;
          letter-spacing: .3em;
          text-transform: uppercase;
          font-size: .78rem;
          line-height: 1.8;
          font-weight: 800;
          color: #9ecde7;
          background: transparent;
          border: none;
          border-radius: 0;
          text-shadow: 0 0 10px rgba(142, 203, 240, 0.7);
        }

        /* OUR WORK PHOTOS */
        .home-page .work-grid {
          display: flex;
          flex-direction: column;
          gap: 18px;
          margin-top: 20px;
          align-items: center;
        }

        .home-page .work-grid img {
          display: block;
          width: 100%;
          max-width: 420px;
          height: auto;
          object-fit: contain;
          border-radius: 16px;
          box-shadow: 0 7px 20px rgba(70,80,130,.14);
          background: transparent;
        }

        .home-page .small-contact {
          max-width: 650px;
          padding: 20px 18px;
          margin: 22px auto;
        }

        .home-page .music-button {
          position: fixed;
          right: 18px;
          bottom: 18px;
          z-index: 20;
          border: 0;
          cursor: pointer;
          padding: 10px 18px;
          border-radius: 30px;
          background: #fff;
          color: #344d5c;
          box-shadow: 0 0 18px rgba(142,203,240,.8);
          font-size: 13px;
        }

        @media (max-width: 480px) {
          .home-page .heart-identity .words {
            letter-spacing: .18em;
            font-size: .7rem;
          }

          .home-page .heart-identity .verse {
            padding: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .home-page .fade {
            opacity: 1;
            transform: none;
            transition: none;
          }

          .home-page .heart-identity .snake {
            animation: none;
            opacity: .6;
          }

          .home-page .brand-logo {
            animation: none;
          }
        }
      `}</style>

      {/* TEAM LOGO AND TEAM NAME */}
      <section className="brand-hero">
        <img
          className="brand-logo"
          src={teamLogo}
          alt="TEAM UNSOLVED logo"
        />

        <img
          className="brand-name"
          src={teamName}
          alt="TEAM UNSOLVED name"
        />

        <p
          style={{
            color: "#c8d7ec",
            fontSize: 15,
            fontWeight: 800,
            margin: "8px 0",
          }}
        >
          Established 2027
        </p>
      </section>

      {/* MANDALA ANIMATION */}
      <section
        className="heart-identity fade"
        aria-label="Every feeling has a story"
      >
        <div className="half">
          <img
            className="halfimg"
            src={teamMandala}
            alt="TEAM UNSOLVED Mandala"
          />

          <svg
            className="orbit"
            viewBox="0 0 420 220"
            aria-hidden="true"
          >
            <defs>
              <filter id="teamGlow">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <path
              className="snake glow"
              d="M 10 200 A 190 190 0 0 1 390 200"
              pathLength="100"
              filter="url(#teamGlow)"
              fill="none"
            />

            <path
              className="snake core"
              d="M 10 200 A 190 190 0 0 1 390 200"
              pathLength="100"
              fill="none"
            />
          </svg>
        </div>

        <p className="verse">Every feeling has a story.</p>
        <p className="words">calm · soft · heartfelt</p>
      </section>

      {/* OUR STORY */}
      <section className="fade" style={sectionStyle}>
        <h2 style={headingStyle}>𝐎𝐔𝐑 𝐒𝐓𝐎𝐑𝐘</h2>
        <p style={{ lineHeight: 1.9, fontSize: 15, color: "#c5d3e8" }}>
          We paused, we missed it, we came back. Now we are here again, with
          new voices and the same soft heart, turning quiet feelings into
          words.
        </p>
      </section>

      {/* WHAT WE DO */}
      <section className="fade" style={sectionStyle}>
        <h2 style={headingStyle}>𝐖𝐇𝐀𝐓 𝐖𝐄 𝐃𝐎</h2>
        <p style={{ lineHeight: 1.9, fontSize: 15, color: "#c5d3e8" }}>
          We are a team of Sri Lankan TikTok page admins. We post calm, sad,
          soft-vibe Sinhala quote videos, made to touch the heart.
        </p>
      </section>

      {/* OUR TEAM */}
      <section className="fade" style={sectionStyle}>
        <h2 style={headingStyle}>𝐎𝐔𝐑 𝐓𝐄𝐀𝐌</h2>

        {profileMessage && <p>{profileMessage}</p>}

        {availableRoles.length > 0 && (
          <>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: 8,
                marginTop: 18,
                marginBottom: 22,
              }}
            >
              {availableRoles.map((tab) => (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setActiveRole(tab.value)}
                  style={{
                    border: activeRole === tab.value
                      ? "1px solid #a8c7f0"
                      : "1px solid rgba(125,157,210,0.3)",
                    borderRadius: 25,
                    padding: "10px 15px",
                    color: activeRole === tab.value ? "#fff" : "#b9c9e4",
                    background: activeRole === tab.value
                      ? "linear-gradient(110deg, #315b91, #655b9b)"
                      : "rgba(10,20,38,0.65)",
                    fontSize: 11,
                    fontWeight: 900,
                    cursor: "pointer",
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
                gap: 16,
                marginTop: 18,
              }}
            >
              {visibleProfiles.map((profile, index) => (
                <article
                  key={`${profile.display_name}-${index}`}
                  style={{
                    padding: 18,
                    border: "1px solid rgba(125,157,210,0.25)",
                    borderRadius: 18,
                    background:
                      "linear-gradient(145deg, rgba(29,47,75,0.98), rgba(35,45,76,0.98))",
                    textAlign: "center",
                    boxShadow: "0 7px 18px rgba(0,0,0,0.22)",
                  }}
                >
                  {profile.logo_url && (
                    <img
                      src={profile.logo_url}
                      alt={`${profile.display_name} logo`}
                      style={{
                        width: 105,
                        height: 105,
                        objectFit: "contain",
                        marginBottom: 10,
                      }}
                    />
                  )}

                  <h3
                    style={{
                      color: "#dce7f7",
                      fontWeight: 900,
                      margin: 0,
                    }}
                  >
                    {profile.display_name}
                  </h3>

                  <p
                    style={{
                      marginTop: 8,
                      fontWeight: 900,
                      color: "#9fb6dc",
                    }}
                  >
                    {roleTabs.find((tab) => tab.value === activeRole)?.label}
                  </p>

                  {profile.public_note && (
                    <p style={{ marginTop: 10 }}>{profile.public_note}</p>
                  )}
                </article>
              ))}
            </div>
          </>
        )}
      </section>

      {/* TEAM RULES */}
      <section className="fade" style={sectionStyle}>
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
              marginTop: 20,
              padding: 17,
              borderRadius: 17,
              background: "rgba(10,20,38,0.72)",
              textAlign: "left",
            }}
          >
            <h3 style={{ color: "#dce7f7", textAlign: "center" }}>
              Team Unsolved 🤍! 🗣️!
            </h3>

            {rules.map((rule, index) => (
              <p
                key={index}
                style={{
                  padding: "10px 7px",
                  color: "#d2def0",
                  lineHeight: 1.8,
                  fontWeight: 700,
                  borderBottom: "1px solid rgba(100,110,180,0.2)",
                }}
              >
                {rule}
              </p>
            ))}

            <h3 style={{ marginTop: 22, textAlign: "center", color: "#b9c9e4" }}>
              WELCOME
            </h3>

            <h3 style={{ textAlign: "center", color: "#dce7f7" }}>
              TEAM UNSOLVED 🤍!
            </h3>

            <p style={{ textAlign: "center" }}>[___________]</p>
          </div>
        )}
      </section>

      {/* REGISTRATION */}
      <section className="fade" style={sectionStyle}>
        <h2 style={headingStyle}>𝐉𝐎𝐈𝐍 𝐎𝐔𝐑 𝐓𝐄𝐀𝐌</h2>

        <p style={{ lineHeight: 1.8, fontSize: 15 }}>
          Become a part of TEAM UNSOLVED and create meaningful content together.
        </p>

        <Link
          to="/register"
          style={{
            display: "inline-block",
            marginTop: 16,
            padding: "13px 27px",
            borderRadius: 30,
            textDecoration: "none",
            color: "#fff",
            fontWeight: 900,
            background:
              "linear-gradient(110deg, #4f78d9, #8060cc, #a06bc9)",
            boxShadow: "0 8px 22px rgba(77,81,170,0.25)",
          }}
        >
          REGISTER NOW
        </Link>
      </section>

      {/* OUR WORK */}
      <section className="fade" style={sectionStyle}>
        <h2 style={headingStyle}>𝐎𝐔𝐑 𝐖𝐎𝐑𝐊</h2>

        <p style={{ lineHeight: 1.8, marginBottom: 14 }}>
          A few of our recent posts.
        </p>

        <div className="work-grid">
          <img
            src="https://qu.ax/x/XF8c8.jpg"
            alt="TEAM UNSOLVED post 1"
            loading="lazy"
          />

          <img
            src="https://qu.ax/x/duWch.jpg"
            alt="TEAM UNSOLVED post 2"
            loading="lazy"
          />

          <img
            src="https://qu.ax/x/YXuVD.jpg"
            alt="TEAM UNSOLVED post 3"
            loading="lazy"
          />
        </div>
      </section>

      {/* WHAT YOU GET */}
      <section className="fade" style={sectionStyle}>
        <h2 style={headingStyle}>𝐖𝐇𝐀𝐓 𝐘𝐎𝐔 𝐆𝐄𝐓</h2>

        <div style={{ textAlign: "left", lineHeight: 2, fontSize: 15 }}>
          <p>🤍 A friendly and creative team community.</p>
          <p>✨ A place to share your ideas and creativity.</p>
          <p>🎬 Opportunities to create calm-vibe content together.</p>
          <p>💜 Support and teamwork with other content creators.</p>
          <p>🌙 A chance to grow with TEAM UNSOLVED.</p>
        </div>

        <div style={{ marginTop: 18 }}>
          <button
            style={{
              ...buttonStyle,
              padding: "9px 17px",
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
                marginTop: 15,
                padding: 15,
                borderRadius: 16,
                background: "rgba(9,20,39,0.82)",
              }}
            >
              <h3 style={{ color: "#dce7f7", fontSize: 16, margin: 0 }}>
                INSHOT MOD DOWNLOAD
              </h3>

              <p style={{ marginTop: 9, lineHeight: 1.8, fontSize: 14 }}>
                Download TEAM UNSOLVED recommended InShot MOD.
              </p>

              <a
                href="https://www.mediafire.com/file/y1b8g97s52wev4k/InShot_2.123.1487.zip/file"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  marginTop: 10,
                  padding: "10px 18px",
                  borderRadius: 25,
                  background: "#435d91",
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
      <section className="fade" style={sectionStyle}>
        <h2 style={headingStyle}>𝐓𝐄𝐀𝐌 𝐀𝐂𝐓𝐈𝐕𝐈𝐓𝐘 & 𝐔𝐏𝐃𝐀𝐓𝐄𝐒</h2>

        <p style={{ lineHeight: 1.8, fontSize: 14 }}>
          Team activities, announcements and new updates will be shared here.
        </p>

        <p style={{ marginTop: 10, color: "#a9bee0", fontWeight: 800 }}>
          Stay connected with TEAM UNSOLVED!
        </p>
      </section>

      {/* FAQ */}
      <section className="fade" style={sectionStyle}>
        <h2 style={headingStyle}>𝐅𝐀𝐐</h2>

        <div style={{ textAlign: "left", lineHeight: 1.8 }}>
          <h3 style={{ color: "#dce7f7", fontSize: 15 }}>
            How can I join TEAM UNSOLVED?
          </h3>

          <p style={{ marginBottom: 15, fontSize: 14 }}>
            Visit the Registration page and submit your application.
          </p>

          <h3 style={{ color: "#dce7f7", fontSize: 15 }}>
            How can I become a team leader?
          </h3>

          <p style={{ marginBottom: 15, fontSize: 14 }}>
            Select your preferred leadership role when completing the registration form.
          </p>

          <h3 style={{ color: "#dce7f7", fontSize: 15 }}>
            Where can I see team members?
          </h3>

          <p style={{ fontSize: 14 }}>
            Approved and published team profiles appear in the Our Team section.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section
        className="fade small-contact"
        style={{
          ...sectionStyle,
          maxWidth: 650,
          padding: "20px 18px",
          margin: "22px auto",
        }}
      >
        <h2
          style={{
            ...headingStyle,
            fontSize: 20,
            marginBottom: 12,
          }}
        >
          𝐂𝐎𝐍𝐓𝐀𝐂𝐓 𝐔𝐒
        </h2>

        <p style={{ marginBottom: 8, fontSize: 14 }}>
          Have a question? Get in touch with TEAM UNSOLVED.
        </p>

        <p style={{ margin: "8px 0", fontSize: 14 }}>
          <strong>Email:</strong>{" "}
          <a
            href="mailto:thikshanadenuwana@gmail.com"
            style={{ color: "#a9c2e6" }}
          >
            thikshanadenuwana724@gmail.com
          </a>
        </p>

        <a
          href="https://wa.me/94765896422"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block",
            marginTop: 8,
            padding: "10px 18px",
            borderRadius: 25,
            background: "#435d91",
            color: "white",
            textDecoration: "none",
            fontWeight: 900,
            fontSize: 12,
          }}
        >
          CONTACT ON WHATSAPP
        </a>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          maxWidth: 850,
          margin: "28px auto 0",
          padding: "22px 15px",
          textAlign: "center",
          color: "#c5d3e8",
          borderTop: "1px solid rgba(125,157,210,0.24)",
          lineHeight: 2,
        }}
      >
        <h3 style={{ fontSize: 17, fontWeight: 900, margin: 0 }}>
          𝐓𝐄𝐀𝐌 𝐔𝐍𝐒𝐎𝐋𝐕𝐄𝐃 🤍
        </h3>

        <p>© 2027 TEAM UNSOLVED</p>
        <p>© All Rights Reserved</p>

        <p style={{ fontWeight: 900 }}>𝕯𝖊𝖓𝖚 🩷!</p>
      </footer>

      <button
        className="music-button"
        onClick={toggleVibe}
        type="button"
      >
        {playing ? "Pause the vibe" : "Feel the vibe"}
      </button>
    </main>
  );
}
