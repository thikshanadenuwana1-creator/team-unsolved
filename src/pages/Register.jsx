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
    role_preference: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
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
        status: "pending",
      }]);

    setLoading(false);

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Application submitted successfully! Please wait for admin approval.");
      setForm({
        full_name: "",
        nickname: "",
        tiktok_username: "",
        age: "",
        dob: "",
        tiktok_url: "",
        role_preference: "",
      });
    }
  }

  return (
    <main style={{ maxWidth: 550, margin: "auto", padding: 20 }}>
      <h1>TEAM UNSOLVED Registration</h1>
      <p>Fill in your details to apply for membership.</p>

      <form onSubmit={submit}>
        {[
          ["full_name", "Full Name"],
          ["nickname", "Nickname"],
          ["tiktok_username", "TikTok Username"],
          ["age", "Age"],
          ["dob", "Date of Birth"],
          ["tiktok_url", "TikTok Profile URL"],
        ].map(([name, label]) => (
          <label key={name} style={{ display: "block", marginBottom: 14 }}>
            {label}
            <input
              name={name}
              type={name === "dob" ? "date" : name === "age" ? "number" : "text"}
              value={form[name]}
              onChange={update}
              required
              style={{ display: "block", width: "100%", padding: 12, marginTop: 5 }}
            />
          </label>
        ))}

        <label>
          Role Preference (Optional)
          <select
            name="role_preference"
            value={form.role_preference}
            onChange={update}
            style={{ display: "block", width: "100%", padding: 12, marginTop: 5 }}
          >
            <option value="">No preference</option>
            <option value="Member">Member</option>
            <option value="Editor">Editor</option>
            <option value="Designer">Designer</option>
          </select>
        </label>

        <button
          type="submit"
          disabled={loading}
          style={{ marginTop: 20, padding: 12, width: "100%" }}
        >
          {loading ? "Submitting..." : "Submit Application"}
        </button>
      </form>

      {message && <p>{message}</p>}
    </main>
  );
}
