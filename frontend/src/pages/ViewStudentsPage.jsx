import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Layout from "../components/Layout";
import "../css/students.css";

export default function ViewStudentsPage() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  const loadStudents = async (query = "") => {
    try {
      const url = query ? `/api/students/?search=${encodeURIComponent(query)}` : "/api/students/";
      const res = await axios.get(url);
      setStudents(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    loadStudents(search);
  };

  return (
    <Layout>
      <div className="page-card">
        <div className="page-header">
          <h1>Student List</h1>
          <Link to="/add-student" className="btn btn-primary">+ Add Student</Link>
        </div>

        <form onSubmit={handleSearch} className="search-bar-row">
          <input
            type="text"
            className="form-control"
            placeholder="Search by name or roll number..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">Search</button>
        </form>

        <table className="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Roll No</th>
              <th>Course</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s, idx) => (
              <tr key={s.id}>
                <td>{idx + 1}</td>
                <td>{s.name}</td>
                <td>{s.student_id}</td>
                <td>{s.course}</td>
                <td>
                  <div className="action-row">
                    <Link to={`/students/${s.id}`} className="btn btn-primary btn-sm">View</Link>
                    <Link to={`/students/${s.id}/edit`} className="btn btn-secondary btn-sm">Edit</Link>
                    <Link to={`/students/${s.id}/delete`} className="btn btn-danger btn-sm">Delete</Link>
                  </div>
                </td>
              </tr>
            ))}
            {students.length === 0 && (
              <tr>
                <td colSpan="5" style={{ textAlign: "center", color: "#64748b" }}>
                  No students found.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="pagination-bar">
          <span>Showing 1 to {students.length} of {students.length} students</span>
        </div>
      </div>
    </Layout>
  );
}
