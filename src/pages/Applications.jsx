import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Trash2, MapPin, Briefcase, Pencil } from "lucide-react";
import { useJobs } from "../context/JobsContext";
import { useNavigate } from "react-router-dom";
import "./Applications.css";

const STATUS_TABS = ["All", "Applied", "Interview", "Offer", "Rejected"];

function Applications({ globalSearch = "", setGlobalSearch }) {
  const { jobs, deleteJob, updateJobStatus } = useJobs();
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const navigate = useNavigate()

  // Filter jobs by status tab, job type, and the top Header search bar
  const filteredJobs = jobs.filter((job) => {
    const matchesStatus =
      statusFilter === "All" || job.status === statusFilter;

    const matchesType =
      typeFilter === "All" || job.type === typeFilter;

    const query = globalSearch.toLowerCase().trim();
    const matchesSearch =
      !query ||
      job.company.toLowerCase().includes(query) ||
      job.position.toLowerCase().includes(query) ||
      (job.location && job.location.toLowerCase().includes(query));

    return matchesStatus && matchesType && matchesSearch;
  });

  // Count how many jobs exist in each status for the filter tabs
  const getStatusCount = (status) => {
    if (status === "All") return jobs.length;
    return jobs.filter((job) => job.status === status).length;
  };

  return (
    <div className="applications-page">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">All Applications</h1>
          <p className="page-subtitle">
            View, filter, and manage all your tracked job opportunities.
          </p>
        </div>
        <Link to="/add" className="btn-primary">
          <Plus size={18} />
          <span>Add Application</span>
        </Link>
      </div>

      {/* Main Table Card */}
      <div className="table-card">
        {/* Filter Bar: Status Tabs on Left, Job Type Select on Right */}
        <div className="filters-bar">
          <div className="status-tabs">
            {STATUS_TABS.map((status) => (
              <button
                key={status}
                type="button"
                className={`filter-tab ${
                  statusFilter === status ? "active" : ""
                }`}
                onClick={() => setStatusFilter(status)}
              >
                <span>{status}</span>
                <span className="tab-count">{getStatusCount(status)}</span>
              </button>
            ))}
          </div>

          <div className="filter-controls">
            <select
              id="type-filter"
              name="typeFilter"
              className="type-select"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <option value="All">All Job Types</option>
              <option value="Full-time">Full-time</option>
              <option value="Internship">Internship</option>
              <option value="Contract">Contract</option>
            </select>
          </div>
        </div>

        {/* Applications Table or Empty State */}
        {filteredJobs.length === 0 ? (
          <div className="empty-state">
            <p className="empty-title">No applications found</p>
            <p className="empty-subtitle">
              Try clearing your search or switching status filters.
            </p>
            {(globalSearch || statusFilter !== "All" || typeFilter !== "All") && (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setStatusFilter("All");
                  setTypeFilter("All");
                  if (setGlobalSearch) setGlobalSearch("");
                }}
              >
                Reset Filters
              </button>
            )}
          </div>
        ) : (
          <div className="table-responsive">
            <table className="jobs-table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Position</th>
                  <th>Location & Type</th>
                  <th>Status</th>
                  <th>Applied Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredJobs.map((job) => (
                  <tr key={job.id}>
                    <td>
                      <div className="company-cell">
                        {job.logo ? (
                          <img
                            src={job.logo}
                            alt={`${job.company} logo`}
                            className="company-logo"
                          />
                        ) : (
                          <div className="company-logo-fallback">
                            {job.company.charAt(0).toUpperCase()}
                          </div>
                        )}
                        <span className="font-semibold">{job.company}</span>
                      </div>
                    </td>

                    <td className="text-muted">{job.position}</td>

                    <td>
                      <div className="meta-cell">
                        <span className="meta-item">
                          <MapPin size={14} />
                          {job.location || "Remote"}
                        </span>
                        <span className="meta-item">
                          <Briefcase size={14} />
                          {job.type}
                        </span>
                      </div>
                    </td>

                    <td>
                      <select
                        aria-label={`Change status for ${job.company}`}
                        className={`status-select status-${job.status.toLowerCase()}`}
                        value={job.status}
                        onChange={(e) =>
                          updateJobStatus(job.id, e.target.value)
                        }
                      >
                        <option value="Applied">Applied</option>
                        <option value="Interview">Interview</option>
                        <option value="Offer">Offer</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </td>

                    <td className="text-muted">{job.appliedDate}</td>

                    <td>
                      <div className="row-actions">
                        <button
                          type="button"
                          className="edit-btn"
                          title="Edit application"
                          onClick={() =>
                            navigate("/add", { state: { jobToEdit: job } })
                          }
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          type="button"
                          className="delete-btn"
                          title="Delete application"
                          onClick={() => deleteJob(job.id)}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Applications;
