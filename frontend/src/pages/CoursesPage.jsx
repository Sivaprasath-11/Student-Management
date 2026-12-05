import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Layout from "../components/Layout";
import "../css/students.css";
import "../css/pages.css";

export default function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const loadCourses = () => {
    axios.get("/api/courses/").then((res) => setCourses(res.data)).catch(() => {});
  };

  useEffect(() => { loadCourses(); }, []);

  const openModal = (course = null) => {
    setEditing(course);
    setName(course ? course.name : "");
    setDescription(course ? course.description : "");
    setIsOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (editing) {
      await axios.put(`/api/courses/${editing.id}/`, { name, description });
    } else {
      await axios.post("/api/courses/", { name, description });
    }
    setIsOpen(false);
    loadCourses();
  };

  return (
    <Layout>
      <div className="page-card">
        <div className="page-header">
          <h1>Courses</h1>
          <button className="btn btn-primary" onClick={() => openModal()}>Add Course</button>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th style={{ textAlign: "center", whiteSpace: "nowrap" }}>Course Name</th>
              <th style={{ textAlign: "center" }}>Description</th>
              <th style={{ textAlign: "center" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c, idx) => (
              <tr key={c.id}>
                <td>{idx + 1}</td>
                <td style={{ textAlign: "center", whiteSpace: "nowrap" }}>{c.name}</td>
                <td style={{ textAlign: "center" }}>{c.description}</td>
                <td>
                  <div className="action-row" style={{ justifyContent: "center" }}>
                    <button className="btn btn-secondary btn-sm" onClick={() => openModal(c)}>Edit</button>
                    <Link to={`/courses/${c.id}/delete`} className="btn btn-danger btn-sm">Delete</Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isOpen && (
        <div className="modal-backdrop" onClick={() => setIsOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ marginBottom: "16px" }}>{editing ? "Edit Course" : "Add Course"}</h2>
            <form onSubmit={handleSave}>
              <div className="form-group">
                <label>Course Name</label>
                <input className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              <div className="form-group">
                <label>Description</label>
                <input className="form-control" value={description} onChange={(e) => setDescription(e.target.value)} required />
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
                <button type="button" className="btn btn-secondary" onClick={() => setIsOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
}
