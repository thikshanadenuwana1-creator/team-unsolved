
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

const roleOptions = [
  { value: "member", label: "TEAM MEMBER" },
  { value: "team_leader", label: "TEAM LEADER" },
  { value: "ac_leader", label: "AC LEADER" },
  { value: "co_leader", label: "CO LEADER" },
];

function getRoleLabel(role) {
  return roleOptions.find((item) => item.value === role)?.label || role || "Not assigned";
}

export default function Admin() {
  const [applications, setApplications] = useState([]);
  const [profiles, setProfiles] = useState([]);
  const [message, setMessage] = useState("Loading...");
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [selectedFiles, setSelectedFiles] = useState({});
  const [notes, setNotes] = useState({});
  const [roleChoices, setRoleChoices] = useState({});

  async function loadDashboard() {
    setLoading(true);
    setMessage("");

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      setMessage("Please log in first.");
      setApplications([]);
      setProfiles([]);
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
      setProfiles([]);
      setLoading(false);
      return;
    }

    const { data: apps, error: appsError } = await supabase
      .from("applications")
      .select("*")
      .order("created_at", { ascending: false });

    if (appsError) {
      setMessage("Could not load applications: " + appsError.message);
      setLoading(false);
      return;
    }

    const { data: profileData, error: profileError } = await supabase
      .from("profiles")
      .select("*");

    setApplications(apps || []);

    if (profileError) {
      setProfiles([]);
      setMessage(
        "Applications loaded, but profiles could not load: " +
          profileError.message
      );
    } else {
      setProfiles(profileData || []);
      setMessage("");
    }

    setLoading(false);
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  function getInitialRole(app) {
    if (roleOptions.some((item) => item.value === app.final_role)) {
      return app.final_role;
    }

    if (roleOptions.some((item) => item.value === app.preferred_role)) {
      return app.preferred_role;
    }

    return "member";
  }

  async function updateApplication(id, updates) {
    setUpdatingId(id);
    setMessage("");

    const { error } = await supabase
      .from("applications")
      .update(updates)
      .eq("id", id);

    if (error) {
      setMessage("Update failed: " + error.message);
      setUpdatingId(null);
      return;
    }

    const existingProfile = profiles.find(
      (profile) => profile.application_id === id
    );

    if (existingProfile && updates.final_role) {
      const { error: profileError } = await supabase
        .from("profiles")
        .update({ role: updates.final_role })
        .eq("application_id", id);

      if (profileError) {
        setMessage(
          "Application updated, but profile role update failed: " +
            profileError.message
        );
        setUpdatingId(null);
        await loadDashboard();
        return;
      }
    }

    if (existingProfile && updates.status === "rejected") {
      const { error: unpublishError } = await supabase
        .from("profiles")
        .update({ published: false })
        .eq("application_id", id);

      if (unpublishError) {
        setMessage(
          "Application rejected, but profile could not be unpublished: " +
            unpublishError.message
        );
        setUpdatingId(null);
        await loadDashboard();
        return;
      }
    }

    await loadDashboard();
    setMessage("Application updated successfully!");
    setUpdatingId(null);
  }

  async function saveProfile(app) {
    setUpdatingId(app.id);
    setMessage("");

    if (!app.final_role) {
      setMessage("Please assign a role before saving the profile.");
      setUpdatingId(null);
      return;
    }

    const existingProfile = profiles.find(
      (profile) => profile.application_id === app.id
    );

    const selectedFile = selectedFiles[app.id];
    let logoUrl = existingProfile?.logo_url || null;

    if (selectedFile) {
      if (!selectedFile.type.startsWith("image/")) {
        setMessage("Please select an image file.");
        setUpdatingId(null);
        return;
      }

      if (selectedFile.size > 5 * 1024 * 1024) {
        setMessage("Logo must be smaller than 5 MB.");
        setUpdatingId(null);
        return;
      }

      const safeFileName = selectedFile.name.replace(
        /[^a-zA-Z0-9._-]/g,
        "_"
      );

      const filePath =
        `application-${app.id}/${Date.now()}-${safeFileName}`;

      const { error: uploadError } = await supabase.storage
        .from("logos")
        .upload(filePath, selectedFile, {
          upsert: true,
          contentType: selectedFile.type,
        });

      if (uploadError) {
        setMessage("Logo upload failed: " + uploadError.message);
        setUpdatingId(null);
        return;
      }

      const { data: publicData } = supabase.storage
        .from("logos")
        .getPublicUrl(filePath);

      logoUrl = publicData.publicUrl;
    }

    const profileData = {
      display_name:
        app.tiktok_page_name?.trim() ||
        app.nickname ||
        app.full_name,
      role: app.final_role,
      logo_url: logoUrl,
      public_note:
        notes[app.id] ?? existingProfile?.public_note ?? "",
      published: existingProfile?.published ?? false,
    };

    let result;

    if (existingProfile) {
      result = await supabase
        .from("profiles")
        .update(profileData)
        .eq("application_id", app.id);
    } else {
      result = await supabase
        .from("profiles")
        .insert([
          {
            application_id: app.id,
            ...profileData,
          },
        ]);
    }

    if (result.error) {
      setMessage("Profile save failed: " + result.error.message);
    } else {
      setMessage("Profile saved successfully!");

      setSelectedFiles((previous) => ({
        ...previous,
        [app.id]: null,
      }));

      await loadDashboard();
    }

    setUpdatingId(null);
  }

  async function togglePublish(profile) {
    setUpdatingId(profile.application_id);
    setMessage("");

    const { error } = await supabase
      .from("profiles")
      .update({ published: !profile.published })
      .eq("application_id", profile.application_id);

    if (error) {
      setMessage("Publish update failed: " + error.message);
    } else {
      await loadDashboard();
      setMessage(
        profile.published
          ? "Profile unpublished."
          : "Profile published successfully!"
      );
    }

    setUpdatingId(null);
  }

  const inputStyle = {
    display: "block",
    width: "100%",
    boxSizing: "border-box",
    padding: 12,
    marginTop: 7,
    borderRadius: 9,
    border: "1px solid #d8c6e8",
    background: "#fff",
    color: "#30213c",
  };

  const buttonStyle = {
    padding: "11px 16px",
    border: "none",
    borderRadius: 9,
    cursor: "pointer",
    background: "#75449a",
    color: "#fff",
    fontWeight: "bold",
  };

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

      <button
        onClick={loadDashboard}
        disabled={loading}
        style={buttonStyle}
      >
        {loading ? "Loading..." : "Refresh Dashboard"}
      </button>

      {message && (
        <p style={{ marginTop: 15, overflowWrap: "anywhere" }}>
          {message}
        </p>
      )}

      <h2 style={{ marginTop: 25 }}>Applications</h2>

      {!loading && applications.length === 0 && (
        <p style={{ marginTop: 15 }}>No applications found.</p>
      )}

      {applications.map((app) => {
        const profile = profiles.find(
          (item) => item.application_id === app.id
        );

        const selectedRole =
          roleChoices[app.id] || getInitialRole(app);

        return (
          <article
            key={app.id}
            style={{
              padding: 18,
              marginTop: 18,
              border: "1px solid #dec8ee",
              borderRadius: 14,
              background: "rgba(255,255,255,0.96)",
              color: "#68417f",
            }}
          >
            <h3>{app.full_name}</h3>

            <p><strong>Gender:</strong> {app.gender || "Not provided"}</p>
            <p><strong>Age:</strong> {app.age}</p>
            <p><strong>Birthday:</strong> {app.dob}</p>
            <p><strong>TikTok Username:</strong> @{app.tiktok_username}</p>
            <p><strong>TikTok Page Name:</strong> {app.tiktok_page_name || "Not provided"}</p>
            <p><strong>Content Type:</strong> {app.content_type || "Not provided"}</p>
            <p><strong>Applicant Type:</strong> {app.applicant_type || "Not provided"}</p>
            <p><strong>Requested Role:</strong> {getRoleLabel(app.preferred_role)}</p>

            <p>
              <strong>TikTok Profile:</strong>{" "}
              <a
                href={app.tiktok_url}
                target="_blank"
                rel="noreferrer"
              >
                Open Profile
              </a>
            </p>

            <p><strong>Status:</strong> {app.status}</p>
            <p><strong>Final Role:</strong> {getRoleLabel(app.final_role)}</p>

            {app.status === "pending" && (
              <div style={{ marginTop: 15 }}>
                <label>
                  Select Final Role
                  <select
                    value={selectedRole}
                    disabled={updatingId === app.id}
                    onChange={(e) =>
                      setRoleChoices((previous) => ({
                        ...previous,
                        [app.id]: e.target.value,
                      }))
                    }
                    style={inputStyle}
                  >
                    {roleOptions.map((role) => (
                      <option key={role.value} value={role.value}>
                        {role.label}
                      </option>
                    ))}
                  </select>
                </label>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 8,
                    marginTop: 12,
                  }}
                >
                  <button
                    disabled={updatingId === app.id}
                    style={{ ...buttonStyle, background: "#438b60" }}
                    onClick={() =>
                      updateApplication(app.id, {
                        status: "accepted",
                        final_role: selectedRole,
                      })
                    }
                  >
                    Accept Application
                  </button>

                  <button
                    disabled={updatingId === app.id}
                    style={{ ...buttonStyle, background: "#c65b75" }}
                    onClick={() =>
                      updateApplication(app.id, {
                        status: "rejected",
                        final_role: null,
                      })
                    }
                  >
                    Reject
                  </button>
                </div>
              </div>
            )}

            {app.status === "accepted" && (
              <div style={{ marginTop: 15 }}>
                <label>
                  Change Role
                  <select
                    value={app.final_role || "member"}
                    disabled={updatingId === app.id}
                    onChange={(e) =>
                      updateApplication(app.id, {
                        final_role: e.target.value,
                      })
                    }
                    style={inputStyle}
                  >
                    {roleOptions.map((role) => (
                      <option key={role.value} value={role.value}>
                        {role.label}
                      </option>
                    ))}
                  </select>
                </label>

                <hr
                  style={{
                    margin: "20px 0",
                    borderColor: "#eadcf5",
                  }}
                />

                <h3>
                  {profile
                    ? "Update Member Profile"
                    : "Create Member Profile"}
                </h3>

                {profile?.logo_url && (
                  <img
                    src={profile.logo_url}
                    alt="Member logo"
                    style={{
                      width: 100,
                      height: 100,
                      objectFit: "contain",
                      display: "block",
                      margin: "12px 0",
                    }}
                  />
                )}

                <label style={{ display: "block", marginTop: 12 }}>
                  Upload Member Logo
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      setSelectedFiles((previous) => ({
                        ...previous,
                        [app.id]: e.target.files?.[0] || null,
                      }))
                    }
                    style={inputStyle}
                  />
                </label>

                <label style={{ display: "block", marginTop: 12 }}>
                  Public Note (Optional)
                  <input
                    type="text"
                    value={
                      notes[app.id] ??
                      profile?.public_note ??
                      ""
                    }
                    onChange={(e) =>
                      setNotes((previous) => ({
                        ...previous,
                        [app.id]: e.target.value,
                      }))
                    }
                    placeholder="Write a short member description"
                    style={inputStyle}
                  />
                </label>

                <button
                  disabled={updatingId === app.id}
                  onClick={() => saveProfile(app)}
                  style={{ ...buttonStyle, marginTop: 15 }}
                >
                  {updatingId === app.id
                    ? "Saving..."
                    : "Save Profile"}
                </button>

                {profile && (
                  <div style={{ marginTop: 12 }}>
                    <p>
                      <strong>Website Status:</strong>{" "}
                      {profile.published
                        ? "Published"
                        : "Not Published"}
                    </p>

                    <button
                      disabled={updatingId === app.id}
                      onClick={() => togglePublish(profile)}
                      style={{
                        ...buttonStyle,
                        background: profile.published
                          ? "#c65b75"
                          : "#438b60",
                      }}
                    >
                      {profile.published
                        ? "Unpublish Profile"
                        : "Publish Profile"}
                    </button>
                  </div>
                )}
              </div>
            )}
          </article>
        );
      })}
    </main>
  );
}
