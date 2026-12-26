import { useState } from "react";

export default function Home() {
  const [showRules, setShowRules] = useState(false);

  const rules = [
    "Disrespect Prohibited",
    "Use TEAM UNSOLVED Logo and Name",
    "No Bot Use",
    "Join Main Group",
    "Keep a Calm Vibe",
    "Treat Each Other Like Siblings",
  ];

  return (
    <main style={{
      maxWidth: "900px",
      margin: "auto",
      padding: "35px 18px",
      textAlign: "center",
      color: "#70458c"
    }}>
      <img
        src="https://qu.ax/EFjAc"
        alt="TEAM UNSOLVED Emblem"
        style={{ width: "130px", height: "130px", objectFit: "contain" }}
      />

      <h1>TEAM UNSOLVED 🤍</h1>

      <img
        src="https://qu.ax/N5UEv"
        alt="TEAM UNSOLVED Wordmark"
        style={{ width: "100%", maxWidth: "350px" }}
      />

      <h3>
        wяι†ε yσυя ѕ†σяу wι†н υѕ , "†εαм υηѕℓσvε∂ !
      </h3>

      <p>Established 2027</p>

      <button onClick={() => setShowRules(!showRules)}>
        {showRules ? "Hide Rules" : "View Team Rules"}
      </button>

      {showRules && (
        <div style={{ marginTop: "15px" }}>
          {rules.map((rule, index) => (
            <p key={index}>• {rule}</p>
          ))}
        </div>
      )}

      <div style={{ marginTop: "30px" }}>
        <a href="/register" style={{ color: "#9b59b6" }}>
          <button>Join TEAM UNSOLVED</button>
        </a>
      </div>
    </main>
  );
}
