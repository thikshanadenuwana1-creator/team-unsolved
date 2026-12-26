
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function Admin() {
  const [applications, setApplications] = useState([]);
  const [message, setMessage] = useState("Loading...");
  const [loading, setLoading] = useState(true);

  async function loadApplications() {
    setLoading(true);
    setMessage("");

    const { data: { user }, error: userError } =
      await supabase.auth.getUser();

    if (userError || !user) {
      setMessage("Please log in first.");
      setLoading(false);
      return;
    }

    const { data: admin, error: adminError } = await supabase
      .from("admin_users")
      .select("active")
      .eq("user_id", user.id)
      .maybeSingle();

    if (adminError || !admin || admin.active !== true) {
      setMessage("Access denied. Admin permission required.");
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("applications")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setMessage(error.message);
    } else {
      setApplications(data || []);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadApplications();
  }, []);

  async function updateStatus(id, status) {
    const { error } = await supabase
      .from("applications")
      .update({ status })
      .eq("id", id);

    if (error) {
      alert(error.message);
    } else {
      await loadApplications();
    }
  }

  return (
    <main style={{ maxWidth: 900, margin: "auto", padding: 20 }}>
      <h1>TEAM UNSOLVED Admin Dashboard</h1>

      <button onClick={loadApplications}>
        Refresh Applications
      </button>

      {loading && <p>Loading applications...</p>}
      {message && <p>{message}</p>}

      {applications.map((app) => (
        <article
          key={app.id}
          style={{
            padding: 16,
            marginTop: 15,
            border: "1px solid #dec8ee",
            borderRadius: 12,
            background: "#fff",
          }}
        >
          <h3>{app.full_name}</h3>
          <p>Nickname: {app.nickname}</p>
          <p>TikTok: {app.tiktok_username}</p>
          <p>Age: {app.age}</p>
          <p>Date of Birth: {app.dob}</p>
          <p>Preferred Role: {app.preferred_role || "No preference"}</p>
          <p>Status: {app.status}</p>

          {app.status === "pending" && (
            <>
              <button onClick={() => updateStatus(app.id, "accepted")}>
                Accept
              </button>

              <button
                onClick={() => updateStatus(app.id, "rejected")}
                style={{ marginLeft: 10 }}
              >
                Reject
              </button>
            </>
          )}
        </article>
      ))}
    </main>
  );
}
