import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Layout from "../components/Layout";
import "../css/students.css";

const COURSES = [
  "B.A", "B.Com", "B.Com.(CA)", "BBA", "B.SC.(CS)",
  "B.SC.(IT)", "BCA", "BE", "ECE", "EEE", "B.TECH.(IT)",
];

const SEMESTERS = ["Semester 1", "Semester 2", "Semester 3", "Semester 4"];

export default function EditMarkPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    student_name: "",
    course: "",
    semester: "Semester 1",
    marks: "",
    grade: "A+",
  });

  useEffect(() => {
    axios.get(`/api/marks/${id}/`).then((res) => {
      setFormData({
        student_name: res.data.student_name || "",
        course: res.data.course || "B.SC.(CS)",
        semester: res.data.semester || "Semester 1",
        marks: res.data.marks ?? "",
        grade: res.data.grade || "A+",
      });
    });
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`/api/marks/${id}/`, {
        ...formData,
        marks: parseInt(formData.marks, 10),
      });
      alert("Marks updated in db.sqlite3!");
      navigate("/marks");
    } catch (err) {
      alert("Update failed: " + JSON.stringify(err.response?.data || err.message));
    }
  };

  return (
    <Layout>
      <div className="page-card" style={{ maxWidth: "580px", margin: "0 auto" }}>
        <div className="page-header">
          <h1>Edit Marks</h1>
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
            <label>Semester</label>
            <select
              className="form-control"
              value={formData.semester}
              onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
            >
              {SEMESTERS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Marks</label>
            <input
              type="number"
              min="0"
              max="100"
              className="form-control"
              value={formData.marks}
              onChange={(e) => setFormData({ ...formData, marks: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>Grade</label>
            <select
              className="form-control"
              value={formData.grade}
              onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
            >
              <option value="A+">A+</option>
              <option value="A">A</option>
              <option value="B+">B+</option>
              <option value="B">B</option>
              <option value="C">C</option>
            </select>
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <button type="submit" className="btn btn-primary">Update Marks</button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate("/marks")}>Cancel</button>
          </div>
        </form>
      </div>
    </Layout>
  );
}