import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Layout from "../components/Layout";
import "../css/students.css";

export default function EditStudentPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    student_id: "",
    course: "",
    email: "",
    phone: "",
    year: "1st year",
  });
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const [fileStatus, setFileStatus] = useState("No file chosen");

  useEffect(() => {
    axios.get(`/api/students/${id}/`).then((res) => {
      setFormData({
        name: res.data.name || "",
        student_id: res.data.student_id || "",
        course: res.data.course || "B.Sc CS",
        email: res.data.email || "",
        phone: res.data.phone || "",
        year: res.data.year || "1st year",
      });
      if (res.data.profile_image_url) {
        setPreview(res.data.profile_image_url);
        setFileStatus("File loaded");
      }
    });
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    const payload = new FormData();
    Object.entries(formData).forEach(([k, v]) => payload.append(k, v));
    if (photo) payload.append("profile_image", photo);

    try {
      await axios.put(`/api/students/${id}/`, payload);
      alert("Student updated in db.sqlite3!");
      navigate(`/students/${id}`);
    } catch (err) {
      alert("Update failed: " + JSON.stringify(err.response?.data || err.message));
    }
  };

  return (
    <Layout>
      <div className="page-card">
        <div className="page-header">
          <h1>Edit Student</h1>
        </div>

        <div className="form-grid-layout">
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "14px" }}>
            {preview ? (
              <img src={preview} alt="Preview" className="student-photo-lg" />
            ) : (
              <div className="student-photo-lg">
                {formData.name ? formData.name.charAt(0).toUpperCase() : "S"}
              </div>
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
                htmlFor="edit-student-photo"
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
              <span style={{ fontSize: "13px", color: preview ? "#16a34a" : "#64748b", fontWeight: 500 }}>
                {fileStatus}
              </span>
              <input
                id="edit-student-photo"
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    setPhoto(file);
                    setPreview(URL.createObjectURL(file));
                    setFileStatus("File loaded");
                  }
                }}
              />
            </div>
          </div>

          <form onSubmit={handleUpdate}>
            <div className="form-group">
              <label>Full Name</label>
              <input
                className="form-control"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label>Roll Number</label>
              <input
                className="form-control"
                value={formData.student_id}
                onChange={(e) => setFormData({ ...formData, student_id: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label>Course</label>
              <select
                className="form-control"
                value={formData.course}
                onChange={(e) => setFormData({ ...formData, course: e.target.value })}
              >
             <option value="B.A">B.A</option>
            <option value="B.Com">B.Com</option>
            <option value="B.COM.CA">B.COM.(CA)</option>
            <option value="BBA">BBA</option>
            <option value="B.SC.CS">B.SC.(CS)</option>
            <option value="B.SC.IT">B.SC.(IT)</option>
            <option value="BCA">BCA</option>
            <option value="BE">BE</option>
            <option value="ECE">ECE</option>
            <option value="EEE">EEE</option>
            <option value="B.TECH">B.TECH.(IT)</option>
              </select>
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                className="form-control"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>

            <div style={{ display: "flex", gap: "10px" }}>
              <button type="submit" className="btn btn-primary">Update Student</button>
              <button type="button" className="btn btn-secondary" onClick={() => navigate("/students")}>Cancel</button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}
