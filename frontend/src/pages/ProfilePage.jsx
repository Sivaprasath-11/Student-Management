import { useState } from "react";
import Layout from "../components/Layout";
import "../css/students.css";

export default function ProfilePage() {
  const [name, setName] = useState(localStorage.getItem("sm_user_name") || "Admin");
  const [email, setEmail] = useState(localStorage.getItem("sm_user_email") || "admin@example.com");
  const [photo, setPhoto] = useState(localStorage.getItem("sm_user_photo") || "");
  const [fileStatus, setFileStatus] = useState(
    localStorage.getItem("sm_user_photo") ? "File loaded" : "No file chosen"
  );
  const role = "Admin";

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setFileStatus("File loaded");
    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();
    localStorage.setItem("sm_user_name", name.trim() || "Admin");
    localStorage.setItem("sm_user_email", email.trim());
    if (photo) localStorage.setItem("sm_user_photo", photo);
    window.dispatchEvent(new Event("profileUpdated"));
    alert("Profile updated!");
  };

  return (
    <Layout>
      <div className="page-card">
        <div className="page-header">
          <h1>My Profile</h1>
        </div>

        <div className="student-detail-box">
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
            {photo ? (
              <img src={photo} alt={name} className="student-photo-lg" />
            ) : (
              <div className="student-photo-lg">{(name || "A").charAt(0).toUpperCase()}</div>
            )}

            <div
              className="form-control"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "6px 10px",
                width: "240px",
              }}
            >
              <label
                htmlFor="profile-photo-upload"
                style={{
                  padding: "4px 10px",
                  background: "#e2e8f0",
                  border: "1px solid #94a3b8",
                  borderRadius: "4px",
                  fontSize: "13px",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  color: "#0f172a",
                }}
              >
                Choose File
              </label>
              <span style={{ fontSize: "13px", color: photo ? "#16a34a" : "#64748b", fontWeight: 500 }}>
                {fileStatus}
              </span>
              <input
                id="profile-photo-upload"
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={handlePhotoChange}
              />
            </div>
          </div>

          <form onSubmit={handleSave} style={{ minWidth: "280px", flex: 1, maxWidth: "420px" }}>
            <div className="form-group">
              <label>Name</label>
              <input
                className="form-control"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Role</label>
              <input className="form-control" value={role} disabled />
            </div>
            <button type="submit" className="btn btn-primary">Update Profile</button>
          </form>
        </div>
      </div>
    </Layout>
  );
}
