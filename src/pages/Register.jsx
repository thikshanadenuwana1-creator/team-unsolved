
import { useState } from "react";
import { supabase } from "../lib/supabase";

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
  const [success, setSuccess] = useState(false);
  const [message, setMessage] = useState("");
  const [copyMessage, setCopyMessage] = useState("");

  function update(e) {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
      ...(name === "applicant_type" && value === "member"
        ? { preferred_role: "member" }
        : {}),
      ...(name === "applicant_type" && value === "leader"
        ? { preferred_role: "" }
        : {}),
    }));
  }

  async function submit(e) {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setSuccess(false);

    const { error } = await supabase
      .from("applications")
      .insert([
        {
          ...form,
          age: Number(form.age),
          status: "pending",
        },
      ]);

    setLoading(false);

    if (error) {
      setMessage("Registration failed: " + error.message);
      return;
    }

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

    setSuccess(true);

    setTimeout(() => {
      setSuccess(false);
    }, 2800);
  }

  async function copyBio() {
    try {
      await navigator.clipboard.writeText("𝗧𝗲𝗮𝗺 𝗨𝗻𝘀𝗼𝗹𝘃𝗲𝗱 🤍!");
      setCopyMessage("Copied successfully!");
    } catch {
      setCopyMessage("Copy failed. Please copy manually.");
    }

    setTimeout(() => setCopyMessage(""), 2500);
  }

  function whatsappLink(number) {
    const text = `✨ TEAM UNSOLVED - LOGO & NAME REQUEST ✨

📌 Page Name: ${pageName}
👤 Admin Name: ${adminName}

🤍 I would like to request a TEAM UNSOLVED logo and page name.

Thank you! ❤️`;

    return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
  }

  const styles = {
    page: {
      minHeight: "100vh",
      padding: "28px 16px 50px",
      color: "#EAF5FF",
      background:
        "radial-gradient(circle at top, #233F68 0%, #101D35 48%, #080F1D 100%)",
    },
    container: {
      maxWidth: "570px",
      margin: "auto",
    },
    heading: {
      textAlign: "center",
      fontSize: "clamp(25px, 6vw, 34px)",
      color: "#B9E5FF",
      textShadow: "0 0 12px rgba(92,190,255,.8)",
      marginBottom: "8px",
    },
    subtitle: {
      textAlign: "center",
      color: "#D0E5F7",
      marginBottom: "28px",
    },
    card: {
      background: "rgba(255,255,255,0.075)",
      border: "1px solid rgba(153,211,255,.3)",
      borderRadius: "18px",
      padding: "20px",
      boxShadow: "0 10px 35px rgba(0,0,0,.25)",
      backdropFilter: "blur(15px)",
      marginBottom: "22px",
    },
    label: {
      display: "block",
      color: "#D9F0FF",
      fontWeight: "700",
      marginBottom: "15px",
      fontSize: "14px",
    },
    input: {
      display: "block",
      width: "100%",
      boxSizing: "border-box",
      marginTop: "7px",
      padding: "13px",
      borderRadius: "10px",
      border: "1px solid rgba(135,203,255,.45)",
      background: "rgba(5,17,35,.78)",
      color: "#FFFFFF",
      outline: "none",
      fontSize: "15px",
      colorScheme: "dark",
    },
    button: {
      width: "100%",
      padding: "15px",
      borderRadius: "12px",
      border: "1px solid rgba(180,225,255,.5)",
      background: "linear-gradient(110deg,#1679B9,#45B7E9,#2365B1)",
      color: "#FFFFFF",
      fontWeight: "900",
      fontSize: "16px",
      letterSpacing: "1px",
      cursor: "pointer",
      boxShadow: "0 0 20px rgba(55,166,235,.35)",
    },
    sectionTitle: {
      color: "#A8DFFF",
      textAlign: "center",
      fontSize: "21px",
      marginTop: "0",
      textShadow: "0 0 10px rgba(91,184,255,.6)",
    },
  };

  return (
    <main style={styles.page}>
      <style>{`
        * {
          box-sizing: border-box;
        }

        .shine-title {
          background: linear-gradient(
            100deg,
            #ffffff,
            #8bd8ff,
            #ffffff,
            #b6eaff
          );
          background-size: 250% auto;
          color: transparent;
          background-clip: text;
          -webkit-background-clip: text;
          animation: textShine 4s linear infinite;
        }

        @keyframes textShine {
          to { background-position: 250% center; }
        }

        .shine-card {
          position: relative;
          overflow: hidden;
        }

        .shine-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: -120%;
          width: 55%;
          height: 100%;
          background: linear-gradient(
            110deg,
            transparent,
            rgba(255,255,255,.12),
            rgba(255,255,255,.38),
            transparent
          );
          transform: skewX(-22deg);
          animation: cardShine 5s ease-in-out infinite;
          pointer-events: none;
        }

        @keyframes cardShine {
          0%, 60% { left: -120%; }
          100% { left: 160%; }
        }

        .register-input:focus {
          border-color: #65CFFF !important;
          box-shadow: 0 0 12px rgba(75,190,255,.35);
        }

        .register-select option {
          background: #10213A;
          color: white;
        }

        .main-submit {
          transition: transform .25s, box-shadow .25s;
        }

        .main-submit:hover {
          transform: translateY(-3px);
          box-shadow: 0 0 25px rgba(73,190,255,.65);
        }

        .success-message {
          animation: successEnter .55s ease both,
                     successBurn .8s ease 2s forwards;
        }

        @keyframes successEnter {
          from {
            opacity: 0;
            transform: scale(.65) translateY(20px);
            filter: blur(10px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
            filter: blur(0);
          }
        }

        @keyframes successBurn {
          to {
            opacity: 0;
            transform: scale(1.35) rotate(-3deg);
            filter: blur(14px);
          }
        }

        .group-link {
          display: block;
          text-align: center;
          text-decoration: none;
          padding: 15px;
          border-radius: 12px;
          font-weight: 900;
          margin-top: 13px;
          transition: .3s;
        }

        .whatsapp-link {
          background: linear-gradient(110deg,#075E36,#20B96C);
          color: white;
          box-shadow: 0 0 16px rgba(37,211,102,.25);
        }

        .tiktok-link {
          background: linear-gradient(110deg,#050505,#292929);
          color: white;
          border: 1px solid #777;
          box-shadow: 0 0 15px rgba(255,255,255,.12);
        }

        .group-link:hover {
          transform: translateY(-3px) scale(1.015);
          filter: brightness(1.2);
        }

        .contact-choice {
          display: block;
          width: 100%;
          padding: 15px;
          margin-top: 12px;
          border-radius: 12px;
          background: #050505;
          border: 1px solid #555;
          color: white;
          text-align: center;
          text-decoration: none;
          font-weight: 900;
          transition: .3s;
        }

        .contact-choice:hover {
          background: #075E36;
          border-color: #25D366;
          box-shadow: 0 0 18px rgba(37,211,102,.35);
          transform: translateY(-2px);
        }

        .copy-button {
          width: 100%;
          padding: 13px;
          border-radius: 10px;
          border: 1px solid #75CFFF;
          color: #EAF8FF;
          background: linear-gradient(100deg,#174D7C,#237BAA);
          font-weight: 900;
          cursor: pointer;
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <div style={styles.container}>
        <h1 className="shine-title" style={styles.heading}>
          𝗧𝗲𝗮𝗺 𝗨𝗻𝘀𝗼𝗹𝘃𝗲𝗱 🤍!
        </h1>

        <p style={styles.subtitle}>
          Join our team. Share your story. Be part of something special.
        </p>

        <section className="shine-card" style={styles.card}>
          {success ? (
            <div className="success-message" style={{
              textAlign: "center",
              padding: "25px 5px",
            }}>
              <div style={{ fontSize: "42px" }}>✨🤍🔥</div>
              <h2 className="shine-title">
                Registration Successful!
              </h2>
              <p style={{ color: "#BDE8FF" }}>
                Your application has been submitted successfully!
              </p>
              <p style={{ color: "#FFFFFF" }}>
                Please wait for admin approval.
              </p>
            </div>
          ) : (
            <>
              <h2 style={styles.sectionTitle}>
                Registration Form
              </h2>

              <p style={{
                textAlign: "center",
                color: "#BFD8EE",
                fontSize: "13px",
                marginBottom: "23px",
              }}>
                Complete the details below to apply.
              </p>

              <form onSubmit={submit}>
                <label style={styles.label}>
                  Full Name
                  <input
                    className="register-input"
                    style={styles.input}
                    name="full_name"
                    value={form.full_name}
                    onChange={update}
                    placeholder="Enter your full name"
                    required
                  />
                </label>

                <label style={styles.label}>
                  Gender
                  <select
                    className="register-input register-select"
                    style={styles.input}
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

                <label style={styles.label}>
                  Age
                  <input
                    className="register-input"
                    style={styles.input}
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

                <label style={styles.label}>
                  Birthday
                  <input
                    className="register-input"
                    style={styles.input}
                    name="dob"
                    type="date"
                    value={form.dob}
                    onChange={update}
                    required
                  />
                </label>

                <label style={styles.label}>
                  TikTok Username
                  <input
                    className="register-input"
                    style={styles.input}
                    name="tiktok_username"
                    value={form.tiktok_username}
                    onChange={update}
                    placeholder="@username"
                    required
                  />
                </label>

                <label style={styles.label}>
                  TikTok Page Name
                  <input
                    className="register-input"
                    style={styles.input}
                    name="tiktok_page_name"
                    value={form.tiktok_page_name}
                    onChange={update}
                    placeholder="Enter your TikTok page name"
                    required
                  />
                </label>

                <label style={styles.label}>
                  What type of content do you create?
                  <select
                    className="register-input register-select"
                    style={styles.input}
                    name="content_type"
                    value={form.content_type}
                    onChange={update}
                    required
                  >
                    <option value="">Select Content Type</option>
                    <option value="love">Love</option>
                    <option value="both">Both</option>
                    <option value="calm_vibe">Calm Vibe</option>
                  </select>
                </label>

                <label style={styles.label}>
                  Choose Your Position
                  <select
                    className="register-input register-select"
                    style={styles.input}
                    name="applicant_type"
                    value={form.applicant_type}
                    onChange={update}
                    required
                  >
                    <option value="">Select Position</option>
                    <option value="member">Member</option>
                    <option value="leader">Leader</option>
                  </select>
                </label>

                {form.applicant_type === "leader" && (
                  <label style={styles.label}>
                    Select Leader Position
                    <select
                      className="register-input register-select"
                      style={styles.input}
                      name="preferred_role"
                      value={form.preferred_role}
                      onChange={update}
                      required
                    >
                      <option value="">Select Leader Role</option>
                      <option value="team_leader">Team Leader</option>
                      <option value="ac_leader">AC Leader</option>
                      <option value="co_leader">Co Leader</option>
                    </select>
                  </label>
                )}

                {message && (
                  <p style={{
                    color: "#FF9292",
                    background: "rgba(255,50,50,.1)",
                    padding: "12px",
                    borderRadius: "9px",
                    overflowWrap: "anywhere",
                  }}>
                    {message}
                  </p>
                )}

                <button
                  className="main-submit"
                  type="submit"
                  disabled={loading}
                  style={{
                    ...styles.button,
                    opacity: loading ? .65 : 1,
                    marginTop: "10px",
                  }}
                >
                  {loading ? "SUBMITTING..." : "SUBMIT APPLICATION ✨"}
                </button>
              </form>
            </>
          )}

          {success && (
            <div style={{ marginTop: "10px" }}>
              <a
                className="group-link whatsapp-link"
                href="https://chat.whatsapp.com/CAawN7Rp84F4mOcDbNT7X1?s=cl&p=a&iam=2"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="shine-title">
                  JOIN WHATSAPP GROUP 🤍
                </span>
              </a>

              <a
                className="group-link tiktok-link"
                href="https://tiktok.me/group/ZSVPLNASS/"
                target="_blank"
                rel="noopener noreferrer"
              >
                JOIN TIKTOK GROUP ✨
              </a>
            </div>
          )}
        </section>

        {/* TEAM BIO */}
        <section className="shine-card" style={styles.card}>
          <h2 style={styles.sectionTitle}>TEAM BIO 🤍</h2>

          <p className="shine-title" style={{
            textAlign: "center",
            fontSize: "20px",
            fontWeight: "900",
            padding: "12px 0",
          }}>
            𝗧𝗲𝗮𝗺 𝗨𝗻𝘀𝗼𝗹𝘃𝗲𝗱 🤍!
          </p>

          <button className="copy-button" onClick={copyBio}>
            COPY TEAM BIO 📋
          </button>

          {copyMessage && (
            <p style={{ textAlign: "center", color: "#8FE5FF" }}>
              {copyMessage}
            </p>
          )}
        </section>

        {/* REQUEST LOGO AND NAME */}
        <section className="shine-card" style={styles.card}>
          <h2 style={styles.sectionTitle}>
            REQUEST LOGO & NAME ✨
          </h2>

          <p style={{
            textAlign: "center",
            color: "#C8DFF2",
            fontSize: "13px",
          }}>
            Enter your page and admin details to request your logo and name.
          </p>

          <label style={styles.label}>
            Page Name
            <input
              className="register-input"
              style={styles.input}
              value={pageName}
              onChange={(e) => setPageName(e.target.value)}
              placeholder="Enter page name"
            />
          </label>

          <label style={styles.label}>
            Admin Name
            <input
              className="register-input"
              style={styles.input}
              value={adminName}
              onChange={(e) => setAdminName(e.target.value)}
              placeholder="Enter admin name"
            />
          </label>

          {pageName.trim() && adminName.trim() && (
            <div style={{ animation: "successEnter .5s ease both" }}>
              <p style={{
                textAlign: "center",
                color: "#8FE5FF",
                fontWeight: "bold",
              }}>
                Choose a WhatsApp Contact
              </p>

              <a
                className="contact-choice"
                href={whatsappLink("94701344952")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span style={{ color: "#25D366" }}>●</span>
                {" "}WHATSAPP CONTACT 01
              </a>

              <a
                className="contact-choice"
                href={whatsappLink("94763268455")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span style={{ color: "#25D366" }}>●</span>
                {" "}WHATSAPP CONTACT 02
              </a>
            </div>
          )}
        </section>

        <p style={{
          textAlign: "center",
          color: "#8DAFCB",
          fontSize: "12px",
          marginTop: "28px",
        }}>
          © TEAM UNSOLVED 🤍
        </p>
      </div>
    </main>
  );
}
