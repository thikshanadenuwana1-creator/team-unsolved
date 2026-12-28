
import { useEffect, useRef, useState } from "react";
import { supabase } from "../lib/supabase";

const TEAM_BIO = "𝗧𝗲𝗮𝗺 𝗨𝗻𝘀𝗼𝗹𝘃𝗲𝗱 🤍!";

const WHATSAPP_GROUP =
  "https://chat.whatsapp.com/CAawN7Rp84F4mOcDbNT7X1?s=cl&p=a&iam=2";

const TIKTOK_GROUP =
  "https://tiktok.me/group/ZSVPLNASS/";

export default function Register() {
  const [form, setForm] = useState({
    full_name: "",
    gender: "",
    age: "",
    dob: "",
    tiktok_username: "",
    tiktok_page_name: "",
    content_type: "",
    applicant_type: "",
    preferred_role: "",
  });

  const [pageName, setPageName] = useState("");
  const [adminName, setAdminName] = useState("");

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const successTimer = useRef(null);
  const copyTimer = useRef(null);

  useEffect(() => {
    return () => {
      if (successTimer.current) {
        window.clearTimeout(successTimer.current);
      }

      if (copyTimer.current) {
        window.clearTimeout(copyTimer.current);
      }
    };
  }, []);

  function update(e) {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
      ...(name === "applicant_type"
        ? {
            preferred_role: value === "member" ? "member" : "",
          }
        : {}),
    }));
  }

  async function submit(e) {
    e.preventDefault();

    if (form.applicant_type === "leader" && !form.preferred_role) {
      setMessage("Please select your leadership role.");
      return;
    }

    setLoading(true);
    setMessage("");

    const username = form.tiktok_username
      .trim()
      .replace(/^@+/, "");

    const applicationData = {
      ...form,
      full_name: form.full_name.trim(),
      nickname: form.full_name.trim(),
      age: Number(form.age),
      tiktok_username: username,
      tiktok_page_name: form.tiktok_page_name.trim(),
      tiktok_url: `https://www.tiktok.com/@${username}`,
      status: "pending",
    };

    const { error } = await supabase
      .from("applications")
      .insert([applicationData]);

    setLoading(false);

    if (error) {
      setMessage("Registration failed: " + error.message);
      return;
    }

    setSubmitted(true);
    setMessage("Your application has been submitted successfully! 🤍");

    successTimer.current = window.setTimeout(() => {
      setMessage("");
    }, 2800);

    setForm({
      full_name: "",
      gender: "",
      age: "",
      dob: "",
      tiktok_username: "",
      tiktok_page_name: "",
      content_type: "",
      applicant_type: "",
      preferred_role: "",
    });
  }

  async function copyBio() {
    try {
      await navigator.clipboard.writeText(TEAM_BIO);

      setCopied(true);

      copyTimer.current = window.setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch {
      setMessage("Unable to copy. Please copy the Team Bio manually.");
    }
  }

  function whatsappLink(number) {
    const text =
      `Hello TEAM UNSOLVED! 🤍\n\n` +
      `I would like to request a Team Logo and Name. ✨\n\n` +
      `Page Name: ${pageName.trim()}\n` +
      `Admin Name: ${adminName.trim()}\n\n` +
      `Please help me with the TEAM UNSOLVED logo and name. 💗`;

    return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
  }

  const inputStyle = {
    width: "100%",
    boxSizing: "border-box",
    display: "block",
    marginTop: 7,
    padding: "13px 14px",
    borderRadius: 11,
    border: "1px solid rgba(151,190,235,0.38)",
    background: "rgba(9,20,40,0.78)",
    color: "#f0f6ff",
    fontSize: 14,
    outline: "none",
  };

  const labelStyle = {
    display: "block",
    marginTop: 17,
    color: "#dceaff",
    fontSize: 14,
    fontWeight: 800,
  };

  const cardStyle = {
    width: "100%",
    boxSizing: "border-box",
    marginTop: 23,
    padding: "21px 17px",
    borderRadius: 17,
    border: "1px solid rgba(133,174,225,0.27)",
    background: "rgba(12,25,48,0.76)",
  };

  return (
    <main className="register-page">
      <style>{`
        .register-page {
          width: 100%;
          min-height: 100vh;
          box-sizing: border-box;
          padding: 28px 14px 45px;
          color: #e4edff;
          background: transparent;
          font-family: 'Trebuchet MS', 'Segoe UI', sans-serif;
        }

        .register-page .register-container {
          width: 100%;
          max-width: 570px;
          margin: 0 auto;
        }

        .register-page .register-title {
          text-align: center;
          color: #e5f1ff;
          font-size: clamp(23px, 6vw, 30px);
          font-weight: 900;
          letter-spacing: 1px;
          text-shadow: 0 0 12px rgba(116,184,255,0.55);
        }

        .register-page .shine-text {
          background: linear-gradient(
            100deg,
            #ffffff 0%,
            #a9d8ff 35%,
            #ffffff 50%,
            #8dcaff 65%,
            #ffffff 100%
          );
          background-size: 200% auto;
          color: #ffffff;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: textShine 4s linear infinite;
        }

        @keyframes textShine {
          to {
            background-position: 200% center;
          }
        }

        .register-page .register-subtitle {
          text-align: center;
          color: #b9cce8;
          font-size: 14px;
          line-height: 1.8;
          margin: 10px auto 24px;
        }

        .register-page .register-card {
          padding: 23px 19px;
          border-radius: 19px;
          border: 1px solid rgba(133,174,225,0.3);
          background: rgba(12,25,48,0.78);
        }

        .register-page .section-heading {
          margin: 0 0 14px;
          color: #b8dcff;
          font-size: 17px;
          font-weight: 900;
          letter-spacing: .5px;
        }

        .register-page input,
        .register-page select {
          color-scheme: dark;
        }

        .register-page input:focus,
        .register-page select:focus {
          border-color: #8dcaff !important;
          box-shadow: 0 0 0 2px rgba(100,170,240,0.13);
        }

        .register-page .register-button {
          width: 100%;
          margin-top: 23px;
          padding: 14px;
          border: 0;
          border-radius: 30px;
          color: white;
          font-size: 14px;
          font-weight: 900;
          letter-spacing: .7px;
          background: linear-gradient(110deg, #315b91, #526eae);
          cursor: pointer;
        }

        .register-page .register-button:disabled {
          opacity: .6;
          cursor: not-allowed;
        }

        .register-page .success-message {
          margin-top: 18px;
          padding: 16px 12px;
          border: 1px solid rgba(116,220,175,.35);
          border-radius: 13px;
          background: rgba(20,100,75,.18);
          color: #a9ffda;
          text-align: center;
          font-weight: 900;
          animation: successFade 2.8s ease forwards;
        }

        @keyframes successFade {
          0% {
            opacity: 0;
            transform: translateY(8px);
          }
          15% {
            opacity: 1;
            transform: translateY(0);
          }
          75% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            transform: translateY(-8px);
          }
        }

        .register-page .error-message {
          color: #ffb5c5;
          overflow-wrap: anywhere;
          line-height: 1.7;
        }

        .register-page .group-link {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 11px;
          margin-top: 13px;
          padding: 14px;
          border-radius: 12px;
          text-align: center;
          text-decoration: none;
          font-size: 14px;
          font-weight: 900;
        }

        .register-page .group-link svg {
          width: 25px;
          height: 25px;
          flex-shrink: 0;
          display: block;
        }

        .register-page .whatsapp-link {
          color: white;
          background: #168d59;
        }

        .register-page .tiktok-link {
          color: white;
          background: #20232d;
          border: 1px solid #64748b;
        }

        .register-page .bio-copy {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          padding: 13px;
          border-radius: 12px;
          background: rgba(7,17,34,.72);
          border: 1px solid rgba(133,174,225,.22);
        }

        .register-page .copy-button {
          padding: 10px 17px;
          border: 0;
          border-radius: 25px;
          color: white;
          background: #416a9f;
          font-weight: 900;
          cursor: pointer;
        }

        /* ANIMATED WHATSAPP REQUEST BUTTONS */

        .register-page .request-link {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 11px;
          width: 100%;
          box-sizing: border-box;
          margin-top: 14px;
          padding: 15px 12px;
          border-radius: 14px;
          text-align: center;
          text-decoration: none;
          color: #aab5c3;
          background: rgba(25,35,48,.85);
          border: 1px solid rgba(130,150,170,.3);
          font-size: 13px;
          font-weight: 900;
          letter-spacing: .4px;
          pointer-events: none;
          opacity: .55;
          transition: all .35s ease;
        }

        .register-page .request-link svg {
          width: 25px;
          height: 25px;
          flex-shrink: 0;
        }

        .register-page .request-link.active {
          color: #ffffff;
          background: linear-gradient(
            110deg,
            #087b49,
            #12a66a,
            #087b49
          );
          background-size: 200% 200%;
          border: 1px solid #65ffc0;
          box-shadow:
            0 0 10px rgba(37,211,102,.45),
            0 0 22px rgba(37,211,102,.2),
            inset 0 0 12px rgba(255,255,255,.08);
          pointer-events: auto;
          opacity: 1;
          animation:
            whatsappGlow 2s ease-in-out infinite,
            whatsappGradient 4s linear infinite;
        }

        .register-page .request-link.active svg {
          animation: whatsappIconPulse 1.6s ease-in-out infinite;
        }

        .register-page .request-link.active:active {
          transform: scale(.97);
        }

        .register-page .request-link.active:hover {
          transform: translateY(-3px);
          box-shadow:
            0 0 16px rgba(37,211,102,.7),
            0 0 30px rgba(37,211,102,.35);
        }

        @keyframes whatsappGlow {
          0%, 100% {
            box-shadow:
              0 0 8px rgba(37,211,102,.35),
              0 0 18px rgba(37,211,102,.12);
          }
          50% {
            box-shadow:
              0 0 16px rgba(37,211,102,.7),
              0 0 32px rgba(37,211,102,.3);
          }
        }

        @keyframes whatsappGradient {
          0% {
            background-position: 0% 50%;
          }
          100% {
            background-position: 200% 50%;
          }
        }

        @keyframes whatsappIconPulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.16);
          }
        }

        .register-page .small-note {
          color: #a9bfdd;
          font-size: 12px;
          line-height: 1.7;
        }

        @media (max-width: 480px) {
          .register-page {
            padding-left: 11px;
            padding-right: 11px;
          }

          .register-page .register-card {
            padding: 19px 14px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .register-page .shine-text,
          .register-page .success-message,
          .register-page .request-link.active,
          .register-page .request-link.active svg {
            animation: none;
          }
        }
      `}</style>

      <div className="register-container">
        <h1 className="register-title shine-text">
          TEAM UNSOLVED 🤍!
        </h1>

        <p className="register-subtitle">
          Apply to become a member of our team.
          <br />
          Every feeling has a story. ✨
        </p>

        {!submitted && (
          <section className="register-card">
            <h2 className="section-heading">
              𝐑𝐄𝐆𝐈𝐒𝐓𝐑𝐀𝐓𝐈𝐎𝐍
            </h2>

            <form onSubmit={submit}>
              <label style={labelStyle}>
                Full Name
                <input
                  style={inputStyle}
                  name="full_name"
                  type="text"
                  value={form.full_name}
                  onChange={update}
                  placeholder="Enter your full name"
                  required
                />
              </label>

              <label style={labelStyle}>
                Gender
                <select
                  style={inputStyle}
                  name="gender"
                  value={form.gender}
                  onChange={update}
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </label>

              <label style={labelStyle}>
                Age
                <input
                  style={inputStyle}
                  name="age"
                  type="number"
                  min="5"
                  max="120"
                  value={form.age}
                  onChange={update}
                  placeholder="Enter your age"
                  required
                />
              </label>

              <label style={labelStyle}>
                Birthday
                <input
                  style={inputStyle}
                  name="dob"
                  type="date"
                  value={form.dob}
                  onChange={update}
                  required
                />
              </label>

              <label style={labelStyle}>
                TikTok Username
                <input
                  style={inputStyle}
                  name="tiktok_username"
                  type="text"
                  value={form.tiktok_username}
                  onChange={update}
                  placeholder="@username"
                  required
                />
              </label>

              <label style={labelStyle}>
                TikTok Page Name
                <input
                  style={inputStyle}
                  name="tiktok_page_name"
                  type="text"
                  value={form.tiktok_page_name}
                  onChange={update}
                  placeholder="Your TikTok page name"
                  required
                />
              </label>

              <label style={labelStyle}>
                Content Type
                <select
                  style={inputStyle}
                  name="content_type"
                  value={form.content_type}
                  onChange={update}
                  required
                >
                  <option value="">Choose Content Type</option>
                  <option value="love">Love</option>
                  <option value="both">Both</option>
                  <option value="calm_vibe">Calm Vibe</option>
                </select>
              </label>

              <label style={labelStyle}>
                Choose Your Position
                <select
                  style={inputStyle}
                  name="applicant_type"
                  value={form.applicant_type}
                  onChange={update}
                  required
                >
                  <option value="">Choose Member or Leader</option>
                  <option value="member">Member</option>
                  <option value="leader">Leader</option>
                </select>
              </label>

              {form.applicant_type === "leader" && (
                <label style={labelStyle}>
                  Choose Leadership Role
                  <select
                    style={inputStyle}
                    name="preferred_role"
                    value={form.preferred_role}
                    onChange={update}
                    required
                  >
                    <option value="">Choose Your Role</option>
                    <option value="team_leader">Team Leader</option>
                    <option value="ac_leader">AC Leader</option>
                    <option value="co_leader">Co Leader</option>
                  </select>
                </label>
              )}

              <button
                className="register-button"
                type="submit"
                disabled={loading}
              >
                {loading ? "SUBMITTING..." : "SUBMIT APPLICATION"}
              </button>
            </form>

            {message && (
              <p className="error-message">{message}</p>
            )}
          </section>
        )}

        {submitted && (
          <section className="register-card">
            {message && (
              <div key="success" className="success-message">
                {message}
              </div>
            )}

            <h2 className="section-heading" style={{ marginTop: 22 }}>
              𝐖𝐄𝐋𝐂𝐎𝐌𝐄 𝐓𝐎 𝐓𝐄𝐀𝐌 𝐔𝐍𝐒𝐎𝐋𝐕𝐄𝐃 🤍!
            </h2>

            <p className="small-note">
              Join our official groups and stay connected with the team.
            </p>

            <a
              className="group-link whatsapp-link"
              href={WHATSAPP_GROUP}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                <path d="M16 2.7A13.2 13.2 0 0 0 4.7 22.7L3 29l6.5-1.7A13.2 13.2 0 1 0 16 2.7Zm0 23.9c-2 0-4-.5-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.8 10.8 0 1 1 16 26.6Zm5.9-8.1c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.8 8.8 0 0 1-2.6-1.6 9.7 9.7 0 0 1-1.8-2.2c-.2-.3 0-.5.1-.7l.5-.6.3-.5c.1-.2 0-.4 0-.6s-.7-1.7-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.2-1.2 2.8 1.2 3.2 1.4 3.4a13.3 13.3 0 0 0 5.1 4.5c.7.3 1.3.5 1.8.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4s-.2-.3-.5-.5Z" />
              </svg>
              <span>JOIN WHATSAPP GROUP 🤍</span>
            </a>

            <a
              className="group-link tiktok-link"
              href={TIKTOK_GROUP}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#25F4EE"
                  d="M19.6 5.2a5.6 5.6 0 0 1-3.4-3.3V1h-3.8v14.7a2.8 2.8 0 1 1-2.8-2.8c.4 0 .8.1 1.1.2v-3.9a6.8 6.8 0 1 0 5.5 6.7V8.4a9.4 9.4 0 0 0 5.1 1.5V6.1c-.6 0-1.2-.3-1.7-.9Z"
                />
                <path
                  fill="#FE2C55"
                  d="M16.2 1.9a5.6 5.6 0 0 0 3.4 3.3c.5.6 1.1.9 1.7.9V9.9a9.4 9.4 0 0 1-5.1-1.5v7.5a6.8 6.8 0 0 1-5.5 6.7c3.2-.7 5.5-3.5 5.5-6.9V8.4a9.4 9.4 0 0 0 5.1 1.5V6.1c-.6 0-1.2-.3-1.7-.9a5.6 5.6 0 0 1-3.4-3.3h-2Z"
                  opacity=".9"
                />
                <path
                  fill="#FFFFFF"
                  d="M16.2 1.9a5.6 5.6 0 0 0 3.4 3.3V5a5.6 5.6 0 0 1-3.4-3.1ZM12.4 1v14.7a2.8 2.8 0 1 1-2.8-2.8c.4 0 .8.1 1.1.2v-3.9a6.8 6.8 0 1 0 5.5 6.7V8.4a9.4 9.4 0 0 0 5.1 1.5V6.1a5.6 5.6 0 0 1-5.1-5.1h-3.8Z"
                />
              </svg>
              <span>JOIN TIKTOK GROUP ✨</span>
            </a>
          </section>
        )}

        {/* TEAM BIO - ALWAYS VISIBLE */}
        <section style={cardStyle}>
          <h2 className="section-heading">
            𝐓𝐄𝐀𝐌 𝐁𝐈𝐎
          </h2>

          <div className="bio-copy">
            <span className="shine-text" style={{ fontWeight: 900 }}>
              {TEAM_BIO}
            </span>

            <button
              type="button"
              className="copy-button"
              onClick={copyBio}
            >
              {copied ? "COPIED ✓" : "COPY"}
            </button>
          </div>
        </section>

        {/* REQUEST LOGO & NAME - ALWAYS VISIBLE */}
        <section style={cardStyle}>
          <h2 className="section-heading">
            𝐑𝐄𝐐𝐔𝐄𝐒𝐓 𝐋𝐎𝐆𝐎 & 𝐍𝐀𝐌𝐄
          </h2>

          <p className="small-note">
            Enter your Page Name and Admin Name to contact us through WhatsApp.
          </p>

          <label style={labelStyle}>
            Page Name
            <input
              style={inputStyle}
              type="text"
              value={pageName}
              onChange={(e) => setPageName(e.target.value)}
              placeholder="Enter your page name"
            />
          </label>

          <label style={labelStyle}>
            Admin Name
            <input
              style={inputStyle}
              type="text"
              value={adminName}
              onChange={(e) => setAdminName(e.target.value)}
              placeholder="Enter admin name"
            />
          </label>

          {pageName.trim() && adminName.trim() ? (
            <>
              <a
                className="request-link active"
                href={whatsappLink("94706192968")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                  <path d="M16 2.7A13.2 13.2 0 0 0 4.7 22.7L3 29l6.5-1.7A13.2 13.2 0 1 0 16 2.7Zm0 23.9c-2 0-4-.5-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.8 10.8 0 1 1 16 26.6Zm5.9-8.1c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.8 8.8 0 0 1-2.6-1.6 9.7 9.7 0 0 1-1.8-2.2c-.2-.3 0-.5.1-.7l.5-.6.3-.5c.1-.2 0-.4 0-.6s-.7-1.7-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.2-1.2 2.8 1.2 3.2 1.4 3.4a13.3 13.3 0 0 0 5.1 4.5c.7.3 1.3.5 1.8.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4s-.2-.3-.5-.5Z" />
                </svg>
                <span>WHATSAPP CONTACT 01 🤍</span>
              </a>

              <a
                className="request-link active"
                href={whatsappLink("94701344952")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                  <path d="M16 2.7A13.2 13.2 0 0 0 4.7 22.7L3 29l6.5-1.7A13.2 13.2 0 1 0 16 2.7Zm0 23.9c-2 0-4-.5-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.8 10.8 0 1 1 16 26.6Zm5.9-8.1c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.8 8.8 0 0 1-2.6-1.6 9.7 9.7 0 0 1-1.8-2.2c-.2-.3 0-.5.1-.7l.5-.6.3-.5c.1-.2 0-.4 0-.6s-.7-1.7-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.2-1.2 2.8 1.2 3.2 1.4 3.4a13.3 13.3 0 0 0 5.1 4.5c.7.3 1.3.5 1.8.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4s-.2-.3-.5-.5Z" />
                </svg>
                <span>WHATSAPP CONTACT 02 ✨</span>
              </a>
            </>
          ) : (
            <>
              <div className="request-link">
                <span>WHATSAPP CONTACT 01 🤍</span>
              </div>

              <div className="request-link">
                <span>WHATSAPP CONTACT 02 ✨</span>
              </div>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
