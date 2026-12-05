import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Layout from "../components/Layout";
import "../css/students.css";
import "../css/pages.css";

const COURSES = [
  "B.A", "B.Com", "B.Com.(CA)", "BBA", "B.SC.(CS)",
  "B.SC.(IT)", "BCA", "BE", "ECE", "EEE", "B.TECH.(IT)",
];

const SEMESTERS = ["Semester 1", "Semester 2", "Semester 3", "Semester 4"];

export default function MarksPage() {
  const [course, setCourse] = useState("");
  const [semester, setSemester] = useState("");
  const [results, setResults] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const [studentName, setStudentName] = useState("");
  const [addCourse, setAddCourse] = useState("");
  const [addSemester, setAddSemester] = useState("Semester 1");
  const [marks, setMarks] = useState("");
  const [grade, setGrade] = useState("A+");

  const loadResults = async () => {
    try {
      const res = await axios.get(
        `/api/marks/?course=${encodeURIComponent(course)}&semester=${encodeURIComponent(semester)}`
      );
      setResults(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadResults();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/api/marks/", {
        student_name: studentName.trim(),
        course: addCourse || "B.SC.(CS)",
        semester: addSemester || "Semester 1",
        marks: parseInt(marks, 10),
        grade: grade || "A+",
      });
      setStudentName("");
      setMarks("");
      setShowAdd(false);
      loadResults();
    } catch (err) {
      alert("Error saving marks: " + JSON.stringify(err.response?.data || err.message));
    }
  };

  return (
    <Layout>
      <div className="page-card">
        <div className="page-header">
          <h1>Marks &amp; Results</h1>
          <button className="btn btn-primary" onClick={() => setShowAdd((p) => !p)}>
            {showAdd ? "Close" : "+ Add Marks"}
          </button>
        </div>

        <div className="filter-row">
          <select
            className="form-control"
            style={{ maxWidth: "200px" }}
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          >
            <option value="">Select Course</option>
            {COURSES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <select
            className="form-control"
            style={{ maxWidth: "200px" }}
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
          >
            <option value="">Select Semester</option>
            {SEMESTERS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <button className="btn btn-primary" onClick={loadResults}>
            Get Result
          </button>
        </div>

        {showAdd && (
          <form onSubmit={handleAdd} className="filter-row" style={{ marginBottom: "20px" }}>
            <input
              className="form-control"
              style={{ maxWidth: "200px" }}
              placeholder="Student Name"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              required
            />
            <select
              className="form-control"
              style={{ maxWidth: "160px" }}
              value={addCourse}
              onChange={(e) => setAddCourse(e.target.value)}
            >
              {COURSES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <select
              className="form-control"
              style={{ maxWidth: "150px" }}
              value={addSemester}
              onChange={(e) => setAddSemester(e.target.value)}
            >
              {SEMESTERS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <input
              type="number"
              min="0"
              max="100"
              className="form-control"
              style={{ maxWidth: "110px" }}
              placeholder="Marks"
              value={marks}
              onChange={(e) => setMarks(e.target.value)}
              required
            />
            <select
              className="form-control"
              style={{ maxWidth: "100px" }}
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
            >
              <option value="A+">A+</option>
              <option value="A">A</option>
              <option value="B+">B+</option>
              <option value="B">B</option>
              <option value="C">C</option>
            </select>
            <button type="submit" className="btn btn-primary">Save</button>
          </form>
        )}

        <table className="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Student Name</th>
              <th>Course</th>
              <th>Semester</th>
              <th>Marks</th>
              <th>Grade</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {results.map((m, idx) => (
              <tr key={m.id}>
                <td>{idx + 1}</td>
                <td>{m.student_name}</td>
                <td>{m.course}</td>
                <td>{m.semester}</td>
                <td>{m.marks}</td>
                <td><strong>{m.grade}</strong></td>
                <td>
                  <div className="action-row">
                    <Link to={`/marks/${m.id}/edit`} className="btn btn-secondary btn-sm">
                      Edit
                    </Link>
                    <Link to={`/marks/${m.id}/delete`} className="btn btn-danger btn-sm">
                      Delete
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
            {results.length === 0 && (
              <tr>
                <td colSpan="7" style={{ textAlign: "center", color: "#64748b" }}>
                  No marks records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}