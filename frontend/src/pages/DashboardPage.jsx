import { useState, useEffect } from "react";
import axios from "axios";
import Layout from "../components/Layout";
import "../css/dashboard.css";

export default function DashboardPage() {
  const userName = localStorage.getItem("sm_user_name") || "Admin";
  const [stats, setStats] = useState({
    total_students: 0,
    total_courses: 0,
    attendance_pct: "0%",
    results_pct: "0%",
  });

  useEffect(() => {
    axios.get("/api/dashboard/stats/")
      .then((res) => setStats(res.data))
      .catch(() => {});
  }, []);

  return (
    <Layout>
      <div className="dashboard-center-wrap">
        <div className="welcome-banner">
          <div className="welcome-cap-icon">
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none">
              <polygon points="12,3.5 2,9 12,14.2 22,9" fill="#0f172a" />
              <path d="M5.5 12.2L12 15.8l6.5-3.6v4.1L12 19.8l-6.5-3.5v-4.1z" fill="#0f172a" />
              <line x1="20.4" y1="9.6" x2="20.4" y2="16.2" stroke="#0f172a" strokeWidth="1.3" />
              <polygon points="20.4,15.6 19.1,19.4 21.7,19.4" fill="#0f172a" />
            </svg>
          </div>
          <h1>Welcome, {userName}!</h1>
          <p>Manage your students easily:-</p>
        </div>

        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-icon blue">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="8" r="3.5" />
                <path d="M2 20c0-3.3 3.1-5.5 7-5.5s7 2.2 7 5.5" />
                <circle cx="17" cy="9" r="2.5" />
                <path d="M17 14.5c2.8 0 5 1.6 5 4.5" />
              </svg>
            </div>
            <div className="stat-label">Total Students</div>
            <div className="stat-value">{stats.total_students}</div>
          </div>

          <div className="stat-card green">
            <div className="stat-icon green">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                <rect x="3" y="5" width="9" height="14" rx="1" />
                <rect x="12" y="5" width="9" height="14" rx="1" />
                <line x1="12" y1="5" x2="12" y2="21" />
              </svg>
            </div>
            <div className="stat-label">Courses</div>
            <div className="stat-value">{stats.total_courses}</div>
          </div>

          <div className="stat-card purple">
            <div className="stat-icon purple">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <line x1="3" y1="10" x2="21" y2="10" />
                <line x1="8" y1="3" x2="8" y2="6" />
                <line x1="16" y1="3" x2="16" y2="6" />
                <polyline points="8 15 11 18 16 13" />
              </svg>
            </div>
            <div className="stat-label">Attendance</div>
            <div className="stat-value">{stats.attendance_pct}</div>
          </div>

          <div className="stat-card orange">
            <div className="stat-icon orange">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="9" r="6" />
                <polyline points="8.5 14 7 22 12 19 17 22 15.5 14" />
              </svg>
            </div>
            <div className="stat-label">Results</div>
            <div className="stat-value">{stats.results_pct}</div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
