import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Layout from "../components/Layout";
import "../css/students.css";

export default function AddStudentPage() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    student_id: "",
    course: "",
    email: "",
    phone: "",
    department: "",
    year: "",
  });
  const [photo, setPhoto] = useState(null);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    axios.get("/api/courses/")
      .then((res) => {
        if (Array.isArray(res.data) && res.data.length > 0) {
          setCourses(res.data.map((c) => c.name));
        }
      })
      .catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg("");

    const payload = new FormData();
    payload.append("name", formData.name.trim());
    payload.append("student_id", formData.student_id.trim());
    payload.append("course", formData.course);
    payload.append("email", formData.email.trim());
    payload.append("phone", formData.phone.trim());
    payload.append("department", formData.department.trim());
    payload.append("year", formData.year);
    payload.append("status", "Active");
    if (photo) payload.append("profile_image", photo);

    try {
      await axios.post("/api/students/", payload);
      navigate("/students");
    } catch (err) {
      const data = err.response?.data;
      if (data && typeof data === "object") {
        const firstErr = Object.entries(data)
          .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : v}`)
          .join(" | ");
        setErrorMsg(firstErr);
      } else {
        setErrorMsg(err.message || "Could not save student to db.sqlite3.");
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <Layout>
      <div className="page-card" style={{ maxWidth: "580px", margin: "0 auto" }}>
        <div
  className="page-header"
  style={{ justifyContent: "center", gap: "12px", marginBottom: "24px" }}
>
  <span
    style={{
      width: "42px",
      height: "42px",
      borderRadius: "10px",
      background: "#eff6ff",
      color: "#1d4ed8",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  </span>
  <h1>Add New Student</h1>
</div>

        {errorMsg && <div className="auth-error">{errorMsg}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              className="form-control"
              placeholder="Enter student name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>Roll Number</label>
            <input
              className="form-control"
              placeholder="Enter roll number (e.g.222AC0501)"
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
            <option>Select Course</option>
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
              {courses.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Department</label>
            <input
              className="form-control"
              placeholder="Enter department"
              value={formData.department}
              onChange={(e) => setFormData({ ...formData, department: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Year</label>
            <select
              className="form-control"
              value={formData.year}
              onChange={(e) => setFormData({ ...formData, year: e.target.value })}
            >
              <option>Select Year</option>
              <option value="1st year">1st year</option>
              <option value="2nd year">2nd year</option>
              <option value="3rd year">3rd year</option>
              <option value="4th year">4th year</option>
            </select>
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter email address"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              className="form-control"
              placeholder="Enter phone number"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Profile Photo</label>
            <input
              type="file"
              accept="image/*"
              className="form-control"
              onChange={(e) => setPhoto(e.target.files[0])}
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: "100%" }} disabled={saving}>
            {saving ? "Saving..." : "Add Student"}
          </button>
        </form>
      </div>
    </Layout>
  );
}
