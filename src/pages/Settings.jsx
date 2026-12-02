import { useState } from "react";
import { Sun, Moon, Download, RotateCcw, Trash2, Check } from "lucide-react";
import { useJobs } from "../context/JobsContext";
import "./Settings.css";

function Settings({ darkMode, setDarkMode }) {
  const { jobs, resetJobs, clearJobs } = useJobs();
  const [statusMessage, setStatusMessage] = useState("");

  const showNotice = (msg) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(""), 3000);
  };

  // Download current jobs array as a JSON file
  const handleExportJSON = () => {
    const dataStr = JSON.stringify(jobs, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "job-applications-backup.json";
    link.click();

    URL.revokeObjectURL(url);
    showNotice("Backup file downloaded!");
  };

  const handleReset = () => {
    if (window.confirm("Restore the 12 sample applications? This will replace your current list.")) {
      resetJobs();
      showNotice("Sample data restored.");
    }
  };

  const handleClearAll = () => {
    if (window.confirm("Delete ALL applications permanently? You cannot undo this.")) {
      clearJobs();
      showNotice("All applications cleared.");
    }
  };

  return (
    <div className="settings-page">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">
            Customize your workspace appearance and manage your saved data.
          </p>
        </div>

        {statusMessage && (
          <div className="toast-badge">
            <Check size={16} />
            <span>{statusMessage}</span>
          </div>
        )}
      </div>

      {/* Section 1: Appearance */}
      <div className="settings-card">
        <div className="settings-card-header">
          <h2 className="section-title">Appearance</h2>
          <p className="settings-desc">
            Choose between Light and Dark theme across the dashboard.
          </p>
        </div>

        <div className="theme-options">
          <button
            type="button"
            className={`theme-choice ${!darkMode ? "active" : ""}`}
            onClick={() => setDarkMode(false)}
          >
            <Sun size={18} />
            <span>Light Mode</span>
          </button>

          <button
            type="button"
            className={`theme-choice ${darkMode ? "active" : ""}`}
            onClick={() => setDarkMode(true)}
          >
            <Moon size={18} />
            <span>Dark Mode</span>
          </button>
        </div>
      </div>

      {/* Section 2: Data & Storage */}
      <div className="settings-card">
        <div className="settings-card-header">
          <h2 className="section-title">Data & Backup</h2>
          <p className="settings-desc">
            Your data is stored locally in your browser ({jobs.length}{" "}
            {jobs.length === 1 ? "application" : "applications"} saved).
          </p>
        </div>

        <div className="settings-actions-list">
          {/* Export Backup */}
          <div className="setting-row">
            <div>
              <h3 className="setting-row-title">Export Applications (JSON)</h3>
              <p className="setting-row-hint">
                Download a backup copy of all your tracked job applications.
              </p>
            </div>
            <button
              type="button"
              className="btn-secondary icon-btn"
              onClick={handleExportJSON}
            >
              <Download size={16} />
              <span>Export JSON</span>
            </button>
          </div>

          {/* Reset Demo Data */}
          <div className="setting-row">
            <div>
              <h3 className="setting-row-title">Reset to Sample Data</h3>
              <p className="setting-row-hint">
                Restore the original 12 demo applications.
              </p>
            </div>
            <button
              type="button"
              className="btn-secondary icon-btn"
              onClick={handleReset}
            >
              <RotateCcw size={16} />
              <span>Reset Demo</span>
            </button>
          </div>

          {/* Clear All Data */}
          <div className="setting-row danger-row">
            <div>
              <h3 className="setting-row-title text-danger">
                Clear All Applications
              </h3>
              <p className="setting-row-hint">
                Remove every entry so you can start tracking from scratch.
              </p>
            </div>
            <button
              type="button"
              className="btn-danger icon-btn"
              onClick={handleClearAll}
            >
              <Trash2 size={16} />
              <span>Clear All</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;