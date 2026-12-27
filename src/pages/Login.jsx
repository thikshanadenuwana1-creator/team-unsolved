
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setMessage("Login failed. Please check your email and password.");
      setLoading(false);
      return;
    }

    const { data: admin, error: adminError } = await supabase
      .from("admin_users")
      .select("active")
      .eq("user_id", data.user.id)
      .maybeSingle();

    if (adminError || !admin || admin.active !== true) {
      await supabase.auth.signOut();
      setMessage("Access denied. Admin permission required.");
      setLoading(false);
      return;
    }

    setLoading(false);
    navigate("/admin");
  }

  return (
    <main style={{
      maxWidth: "420px",
      margin: "50px auto",
      padding: "25px",
      background: "rgba(255,255,255,0.9)",
      borderRadius: "20px",
      boxShadow: "0 8px 30px rgba(147,96,181,0.15)",
      color: "#68417f",
    }}>
      <h1 style={{ textAlign: "center", marginBottom: "10px" }}>
        TEAM UNSOLVED
      </h1>

      <p style={{ textAlign: "center", marginBottom: "25px" }}>
        Admin Login
      </p>

      <form onSubmit={handleLogin}>
        <label>
          Email Address
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="username"
            style={{
              display: "block",
              width: "100%",
              padding: "13px",
              margin: "8px 0 18px",
            }}
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
            style={{
              display: "block",
              width: "100%",
              padding: "13px",
              margin: "8px 0 20px",
            }}
          />
        </label>

        <button
          type="submit"
          disabled={loading}
          style={{ width: "100%" }}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      {message && (
        <p style={{ marginTop: "18px", textAlign: "center" }}>
          {message}
        </p>
      )}
    </main>
  );
}
