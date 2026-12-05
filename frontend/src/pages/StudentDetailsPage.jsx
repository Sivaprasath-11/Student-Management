import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import Layout from "../components/Layout";
import "../css/students.css";

export default function StudentDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);

  useEffect(() => {
    axios.get(`/api/students/${id}/`)
      .then((res) => setStudent(res.data))
      .catch(() => {});
  }, [id]);

  if (!student) {
    return (
      <Layout>
        <div className="page-card">Loading student details...</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="page-card">
        <div className="page-header">
          <h1>Student Details</h1>
          <Link to={`/students/${id}/edit`} className="btn btn-primary">Edit Student</Link>
        </div>

        <div className="student-detail-box">
          {student.profile_image_url ? (
            <img src={student.profile_image_url} alt={student.name} className="student-photo-lg" />
          ) : (
            <div className="student-photo-lg">{student.name.charAt(0).toUpperCase()}</div>
          )}

          <div className="detail-table">
            <div><strong>Name:</strong> {student.name}</div>
            <div><strong>Roll No:</strong> {student.student_id}</div>
            <div><strong>Course:</strong> {student.course}</div>
            <div><strong>Email:</strong> {student.email}</div>
            <div><strong>Phone:</strong> {student.phone || "N/A"}</div>
            <div><strong>Year:</strong> {student.year}</div>
            <div><strong>Status:</strong> {student.status}</div>
          </div>
        </div>

        <div style={{ marginTop: "24px" }}>
          <button className="btn btn-primary" onClick={() => navigate("/students")}>Back</button>
        </div>
      </div>
    </Layout>
  );
}
