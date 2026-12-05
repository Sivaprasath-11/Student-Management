import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Layout from "../components/Layout";
import "../css/students.css";

export default function DeleteStudentPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const handleConfirmDelete = async () => {
    try {
      await axios.delete(`/api/students/${id}/`);
      navigate("/students");
    } catch (err) {
      alert("Delete failed: " + err.message);
    }
  };

  return (
    <Layout>
      <div
        style={{
          minHeight: "calc(100vh - 110px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div className="delete-confirm-card" style={{ margin: 0, width: "420px", maxWidth: "100%" }}>
          <div style={{ marginBottom: "10px", display: "flex", justifyContent: "center" }}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
              <path
                d="M9 3h6l1 2h4v2H4V5h4l1-2z"
                fill="#dc2626"
              />
              <path
                d="M6 8h12l-1 13a2 2 0 0 1-2 1.8H9A2 2 0 0 1 7 21L6 8z"
                fill="#dc2626"
              />
              <rect x="9.2" y="10.5" width="1.4" height="8" rx="0.7" fill="#ffffff" />
              <rect x="11.3" y="10.5" width="1.4" height="8" rx="0.7" fill="#ffffff" />
              <rect x="13.4" y="10.5" width="1.4" height="8" rx="0.7" fill="#ffffff" />
            </svg>
          </div>

          <h2>Are you sure?</h2>
          <p>Do you want to delete this student?</p>

          <div style={{ display: "flex", justifyContent: "center", gap: "12px" }}>
            <button className="btn btn-danger" onClick={handleConfirmDelete}>
              Delete
            </button>
            <button className="btn btn-secondary" onClick={() => navigate("/students")}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
