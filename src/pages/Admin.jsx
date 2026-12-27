
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function Admin() {
  const [applications, setApplications] = useState([]);
  const [message, setMessage] = useState("Loading...");
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  async function loadApplications() {
    setLoading(true);
    setMessage("");

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      setMessage("Please log in first.");
      setApplications([]);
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
      setApplications([]);
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("applications")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setMessage("Could not load applications: " + error.message);
    } else {
      setApplications(data || []);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadApplications();
  }, []);

  async function updateApplication(id, updates) {
    setUpdatingId(id);
    setMessage("");

    const { error } = await supabase
      .from("applications")
      .update(updates)
      .eq("id", id);

    if (error) {
      setMessage("Update failed: " + error.message);
    } else {
      setMessage("Application updated successfully!");
      await loadApplications();
    }

    setUpdatingId(null);
  }

  return (
    <main
      style={{
        maxWidth: 950,
        margin: "auto",
        padding: 20,
        color: "#68417f",
      }}
    >
      <h1>TEAM UNSOLVED Admin Dashboard</h1>

      <button onClick={loadApplications} disabled={loading}>
        {loading ? "Loading..." : "Refresh Applications"}
      </button>

      {message && <p style={{ marginTop: 15 }}>{message}</p>}

      {!loading && applications.length === 0 && !message.includes("Access denied") && (
        <p style={{ marginTop: 20 }}>No applications found.</p>
      )}

      {applications.map((app) => (
        <article
          key={app.id}
          style={{
            padding: 18,
            marginTop: 18,
            border: "1px solid #dec8ee",
            borderRadius: 14,
            background: "rgba(255,255,255,0.95)",
          }}
        >
          <h3>{app.full_name}</h3>

          <p>Nickname: {app.nickname}</p>
          <p>TikTok Username: {app.tiktok_username}</p>
          <p>Age: {app.age}</p>
          <p>Date of Birth: {app.dob}</p>
          <p>TikTok URL: {app.tiktok_url}</p>
          <p>Preferred Role: {app.preferred_role || "No preference"}</p>
          <p>Status: {app.status}</p>
          <p>Final Role: {app.final_role || "Not assigned"}</p>

          {app.status === "pending" && (
            <>
              <button
                disabled={updatingId === app.id}
                onClick={() =>
                  updateApplication(app.id, {
                    status: "accepted",
                    final_role: "member",
                  })
                }
              >
                Accept as Member
              </button>

              <button
                disabled={updatingId === app.id}
                style={{ marginLeft: 8 }}
                onClick={() =>
                  updateApplication(app.id, {
                    status: "accepted",
                    final_role: "leader",
                  })
                }
              >
                Accept as Leader
              </button>

              <button
                disabled={updatingId === app.id}
                style={{
                  marginLeft: 8,
                  background: "#c65b75",
                }}
                onClick={() =>
                  updateApplication(app.id, {
                    status: "rejected",
                    final_role: null,
                  })
                }
              >
                Reject
              </button>
            </>
          )}

          {app.status === "accepted" && (
            <div style={{ marginTop: 15 }}>
              <label>
                Change Role:{" "}
                <select
                  value={app.final_role || "member"}
                  disabled={updatingId === app.id}
                  onChange={(e) =>
                    updateApplication(app.id, {
                      final_role: e.target.value,
                    })
                  }
                  style={{ padding: 10 }}
                >
                  <option value="member">Member</option>
                  <option value="leader">Leader</option>
                </select>
              </label>
            </div>
          )}
        </article>
      ))}
    </main>
  );
}

