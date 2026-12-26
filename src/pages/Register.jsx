
import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function Register() {
  const [form, setForm] = useState({
    full_name: "",
    nickname: "",
    tiktok_username: "",
    age: "",
    dob: "",
    tiktok_url: "",
    preferred_role: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function update(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { error } = await supabase
      .from("applications")
      .insert([{
        ...form,
        age: Number(form.age),
        preferred_role: form.preferred_role || null,
        status: "pending",
      }]);

    setLoading(false);

    if (error) {
      setMessage("Registration failed: " + error.message);
    } else {
      setMessage(
        "Application submitted successfully! Please wait for admin approval."
      );

      setForm({
        full_name: "",
        nickname: "",
        tiktok_username: "",
        age: "",
        dob: "",
        tiktok_url: "",
        preferred_role: "",
      });
    }
  }

  return (
    <main style={{
      maxWidth: "550px",
      margin: "auto",
      padding: "25px 20px",
      color: "#70458c",
    }}>
      <h1>TEAM UNSOLVED Registration</h1>
      <p>Apply to become a TEAM UNSOLVED member.</p>

      <form onSubmit={submit}>
        {[
          ["full_name", "Full Name", "text"],
          ["nickname", "Nickname", "text"],
          ["tiktok_username", "TikTok Username", "text"],
          ["age", "Age", "number"],
          ["dob", "Date of Birth", "date"],
          ["tiktok_url", "TikTok Profile URL", "url"],
        ].map(([name, label, type]) => (
          <label
            key={name}
            style={{
              display: "block",
              marginBottom: "15px",
            }}
          >
            {label}

            <input
              name={name}
              type={type}
              value={form[name]}
              onChange={update}
              required
              min={type === "number" ? 5 : undefined}
              max={type === "number" ? 120 : undefined}
              style={{
                display: "block",
                width: "100%",
                padding: "12px",
                marginTop: "6px",
              }}
            />
          </label>
        ))}

        <label style={{ display: "block" }}>
          Role Preference (Optional)

          <select
            name="preferred_role"
            value={form.preferred_role}
            onChange={update}
            style={{
              display: "block",
              width: "100%",
              padding: "12px",
              marginTop: "6px",
            }}
          >
            <option value="">No preference</option>
            <option value="leader">Leader</option>
            <option value="member">Member</option>
          </select>
        </label>

        <button
          type="submit"
          disabled={loading}
          style={{
            marginTop: "20px",
            width: "100%",
            padding: "14px",
          }}
        >
          {loading ? "Submitting..." : "Submit Application"}
        </button>
      </form>

      {message && (
        <p style={{ marginTop: "18px" }}>
          {message}
        </p>
      )}
    </main>
  );
}
