import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Layout from "../components/Layout";
import "../css/students.css";

const COURSES = [
  "B.A", "B.Com", "B.Com.(CA)", "BBA", "B.SC.(CS)",
  "B.SC.(IT)", "BCA", "BE", "ECE", "EEE", "B.TECH.(IT)",
];

export default function EditAttendancePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    student_name: "",
    course: "",
    month: "",
    status: "Present",
  });

  useEffect(() => {
    axios.get(`/api/attendance/${id}/`).then((res) => {
      setFormData({
        student_name: res.data.student_name || "",
        course: res.data.course || "B.SC.(CS)",
        month: res.data.month || "",
        status: res.data.status || "Present",
      });
    });
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`/api/attendance/${id}/`, formData);
      alert("Attendance updated in db.sqlite3!");
      navigate("/attendance");
    } catch (err) {
      alert("Update failed: " + JSON.stringify(err.response?.data || err.message));
    }
  };

  return (
    <Layout>
      <div className="page-card" style={{ maxWidth: "580px", margin: "0 auto" }}>
        <div className="page-header">
          <h1>Edit Attendance</h1>
        </div>

        <form onSubmit={handleUpdate}>
          <div className="form-group">
            <label>Student Name</label>
            <input
              className="form-control"
              value={formData.student_name}
              onChange={(e) => setFormData({ ...formData, student_name: e.target.value })}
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
              {COURSES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Month / Date / Day</label>
            <input
              className="form-control"
              value={formData.month}
              onChange={(e) => setFormData({ ...formData, month: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>Status</label>
            <select
              className="form-control"
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            >
              <option value="Present">Present</option>
              <option value="Absent">Absent</option>
            </select>
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <button type="submit" className="btn btn-primary">Update Attendance</button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate("/attendance")}>Cancel</button>
          </div>
        </form>
      </div>
    </Layout>
  );
}
