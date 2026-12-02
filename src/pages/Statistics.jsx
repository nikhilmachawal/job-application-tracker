import { TrendingUp, Award, Clock } from "lucide-react";
import { useJobs } from "../context/JobsContext";
import "./Statistics.css";

function Statistics() {
  const { jobs } = useJobs();
  const total = jobs.length;

  // Status counts
  const appliedCount = jobs.filter((j) => j.status === "Applied").length;
  const interviewCount = jobs.filter((j) => j.status === "Interview").length;
  const offerCount = jobs.filter((j) => j.status === "Offer").length;
  const rejectedCount = jobs.filter((j) => j.status === "Rejected").length;

  // Type & location counts
  const internshipCount = jobs.filter((j) => j.type === "Internship").length;
  const fullTimeCount = jobs.filter((j) => j.type === "Full-time").length;
  const contractCount = jobs.filter((j) => j.type === "Contract").length;

  const remoteCount = jobs.filter(
    (j) => j.location && j.location.toLowerCase().includes("remote")
  ).length;
  const onsiteCount = total - remoteCount;

  // Helper to safely calculate percentages (avoids dividing by 0)
  const getPercent = (count, base = total) => {
    if (base === 0) return 0;
    return Math.round((count / base) * 100);
  };

  // Key rates
  const positiveResponses = interviewCount + offerCount;
  const responseRate = getPercent(positiveResponses, total);
  const offerRate = getPercent(offerCount, interviewCount + offerCount);
  const activeCount = appliedCount + interviewCount;

  const statusBreakdown = [
    { label: "Applied", count: appliedCount, color: "blue" },
    { label: "Interview", count: interviewCount, color: "green" },
    { label: "Offer", count: offerCount, color: "yellow" },
    { label: "Rejected", count: rejectedCount, color: "red" },
  ];

  const typeBreakdown = [
    { label: "Internship", count: internshipCount, color: "primary" },
    { label: "Full-time", count: fullTimeCount, color: "blue" },
    { label: "Contract", count: contractCount, color: "yellow" },
  ];

  return (
    <div className="statistics-page">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Statistics</h1>
          <p className="page-subtitle">
            Insights and conversion rates across your {total} applications.
          </p>
        </div>
      </div>

      {/* Top 3 Highlight Rate Cards */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Interview / Offer Rate</span>
            <div className="kpi-icon icon-green">
              <TrendingUp size={18} />
            </div>
          </div>
          <h2 className="kpi-value">{responseRate}%</h2>
          <p className="kpi-hint">
            {positiveResponses} of {total} applications reached interview or offer
          </p>
        </div>

        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Offer Conversion</span>
            <div className="kpi-icon icon-yellow">
              <Award size={18} />
            </div>
          </div>
          <h2 className="kpi-value">{offerRate}%</h2>
          <p className="kpi-hint">
            {offerCount} {offerCount === 1 ? "offer" : "offers"} from{" "}
            {positiveResponses} advanced applications
          </p>
        </div>

        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Active Pipeline</span>
            <div className="kpi-icon icon-blue">
              <Clock size={18} />
            </div>
          </div>
          <h2 className="kpi-value">{activeCount}</h2>
          <p className="kpi-hint">
            Applications still awaiting response or in interviews
          </p>
        </div>
      </div>

      {/* Bottom 2-Column Progress Bar Breakdowns */}
      <div className="charts-grid">
        {/* Card 1: Status Breakdown */}
        <div className="chart-card">
          <h2 className="section-title">Applications by Status</h2>
          <p className="chart-subtitle">Distribution across hiring stages</p>

          <div className="bars-list">
            {statusBreakdown.map((item) => {
              const pct = getPercent(item.count);
              return (
                <div key={item.label} className="bar-item">
                  <div className="bar-header">
                    <span className="bar-label">{item.label}</span>
                    <span className="bar-stats">
                      {item.count} ({pct}%)
                    </span>
                  </div>
                  <div className="bar-track">
                    <div
                      className={`bar-fill fill-${item.color}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Card 2: Job Type & Work Mode */}
        <div className="chart-card">
          <h2 className="section-title">Role Type & Work Mode</h2>
          <p className="chart-subtitle">Breakdown by role category and location</p>

          <div className="bars-list">
            {typeBreakdown.map((item) => {
              const pct = getPercent(item.count);
              return (
                <div key={item.label} className="bar-item">
                  <div className="bar-header">
                    <span className="bar-label">{item.label}</span>
                    <span className="bar-stats">
                      {item.count} ({pct}%)
                    </span>
                  </div>
                  <div className="bar-track">
                    <div
                      className={`bar-fill fill-${item.color}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="work-mode-split">
            <div className="mode-box">
              <span className="mode-number">{remoteCount}</span>
              <span className="mode-label">
                Remote ({getPercent(remoteCount)}%)
              </span>
            </div>
            <div className="mode-divider" />
            <div className="mode-box">
              <span className="mode-number">{onsiteCount}</span>
              <span className="mode-label">
                On-site / Hybrid ({getPercent(onsiteCount)}%)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Statistics;