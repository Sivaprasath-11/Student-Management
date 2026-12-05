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

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const DAYS = [
  "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday",
];

function formatDateWithDay(dateStr) {
  if (!dateStr) return "";
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  const monthName = MONTHS[dt.getMonth()];
  const dayName = DAYS[dt.getDay()];
  return `${monthName} ${String(d).padStart(2, "0")}, ${y} (${dayName})`;
}

export default function AttendancePage() {
  const [course, setCourse] = useState("");
  const [month, setMonth] = useState("");
  const [records, setRecords] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const [studentName, setStudentName] = useState("");
  const [addCourse, setAddCourse] = useState("");
  const [addDate, setAddDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [status, setStatus] = useState("Present");

  const loadReport = async () => {
    try {
      const res = await axios.get(
        `/api/attendance/?course=${encodeURIComponent(course)}&month=${encodeURIComponent(month)}`
      );
      setRecords(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadReport();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/api/attendance/", {
        student_name: studentName.trim(),
        course: addCourse || "",
        month: formatDateWithDay(addDate),
        status,
      });
      setStudentName("");
      setShowAdd(false);
      loadReport();
    } catch (err) {
      alert("Error saving attendance: " + JSON.stringify(err.response?.data || err.message));
    }
  };

  return (
    <Layout>
      <div className="page-card">
        <div className="page-header">
          <h1>Attendance Management</h1>
          <button className="btn btn-primary" onClick={() => setShowAdd((p) => !p)}>
            {showAdd ? "Close" : "+ Mark Attendance"}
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
            value={month}
            onChange={(e) => setMonth(e.target.value)}
          >
            <option value="">Select Month</option>
            {MONTHS.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>

          <button className="btn btn-primary" onClick={loadReport}>
            Get Report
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
            <input
              type="date"
              className="form-control"
              style={{ maxWidth: "170px" }}
              value={addDate}
              onChange={(e) => setAddDate(e.target.value)}
              required
            />
            <span style={{ fontSize: "13px", color: "#475569", fontWeight: 600 }}>
              {formatDateWithDay(addDate)}
            </span>
            <select
              className="form-control"
              style={{ maxWidth: "130px" }}
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Present">Present</option>
              <option value="Absent">Absent</option>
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
              <th>Month / Date / Day</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r, idx) => (
              <tr key={r.id}>
                <td>{idx + 1}</td>
                <td>{r.student_name}</td>
                <td>{r.course}</td>
                <td>{r.month}</td>
                <td>
                  <span className={r.status === "Present" ? "badge-present" : "badge-absent"}>
                    {r.status}
                  </span>
                </td>
                <td>
                  <div className="action-row">
                    <Link to={`/attendance/${r.id}/edit`} className="btn btn-secondary btn-sm">
                      Edit
                    </Link>
                    <Link to={`/attendance/${r.id}/delete`} className="btn btn-danger btn-sm">
                      Delete
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
            {records.length === 0 && (
              <tr>
                <td colSpan="6" style={{ textAlign: "center", color: "#64748b" }}>
                  No attendance records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      </Layout>
  )
}
