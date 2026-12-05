import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import "../css/students.css";
import "../css/pages.css";

export default function SettingsPage() {
  const [emailNotif, setEmailNotif] = useState(true);
  const [smsNotif, setSmsNotif] = useState(true);
  const [darkMode, setDarkMode] = useState(() => document.body.classList.contains("dark-mode"));

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);

  const handleSave = () => {
    alert("Settings saved!");
  };

  return (
    <Layout>
      <div className="page-card">
        <div className="page-header">
          <h1>Settings</h1>
        </div>

        <div className="settings-list">
          <div className="setting-item">
            <span>Email Notifications</span>
            <label className="toggle-switch">
              <input type="checkbox" checked={emailNotif} onChange={(e) => setEmailNotif(e.target.checked)} />
              <span className="toggle-slider" />
            </label>
          </div>

          <div className="setting-item">
            <span>SMS Notifications</span>
            <label className="toggle-switch">
              <input type="checkbox" checked={smsNotif} onChange={(e) => setSmsNotif(e.target.checked)} />
              <span className="toggle-slider" />
            </label>
          </div>

          <div className="setting-item">
            <span>Dark Mode</span>
            <label className="toggle-switch">
              <input type="checkbox" checked={darkMode} onChange={(e) => setDarkMode(e.target.checked)} />
              <span className="toggle-slider" />
            </label>
          </div>

          <div>
            <button className="btn btn-primary" onClick={handleSave}>Save Settings</button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
