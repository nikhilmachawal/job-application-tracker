import { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useJobs } from "../context/JobsContext";
import "./AddApplication.css";

// Helper: Convert "Mar 10, 2025" -> "2025-03-10" for <input type="date" />
function formatForDateInput(dateString, fallback) {
  if (!dateString) return fallback;
  const parsed = new Date(dateString);
  if (isNaN(parsed.getTime())) return fallback;
  const year = parsed.getFullYear();
  const month = String(parsed.getMonth() + 1).padStart(2, "0");
  const day = String(parsed.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const AddApplication = () => {
  const { addJob, updateJob } = useJobs();
  const navigate = useNavigate();
  const location = useLocation();

  // Check if we arrived here from the "Edit" button
  const jobToEdit = location.state?.jobToEdit || null;
  const isEditing = Boolean(jobToEdit);

  const today = new Date().toISOString().split("T")[0];

  const [company, setCompany] = useState(jobToEdit?.company || "");
  const [position, setPosition] = useState(jobToEdit?.position || "");
  const [locationField, setLocationField] = useState(jobToEdit?.location || "");
  const [type, setType] = useState(jobToEdit?.type || "Full-time");
  const [status, setStatus] = useState(jobToEdit?.status || "Applied");
  const [appliedDate, setAppliedDate] = useState(
    formatForDateInput(jobToEdit?.appliedDate, today)
  );
  const [logo, setLogo] = useState(jobToEdit?.logo || "");

  // Reset form if user clicks "+ Add Application" in sidebar while already on /add
  useEffect(() => {
    if (jobToEdit) {
      setCompany(jobToEdit.company || "");
      setPosition(jobToEdit.position || "");
      setLocationField(jobToEdit.location || "");
      setType(jobToEdit.type || "Full-time");
      setStatus(jobToEdit.status || "Applied");
      setAppliedDate(formatForDateInput(jobToEdit.appliedDate, today));
      setLogo(jobToEdit.logo || "");
    } else {
      setCompany("");
      setPosition("");
      setLocationField("");
      setType("Full-time");
      setStatus("Applied");
      setAppliedDate(today);
      setLogo("");
    }
  }, [jobToEdit, today]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const formattedDate = new Date(appliedDate).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    const jobData = {
      id: isEditing ? jobToEdit.id : Date.now(),
      company: company.trim(),
      position: position.trim(),
      location: locationField.trim() || "Remote",
      type,
      status,
      appliedDate: formattedDate,
      logo: logo.trim(),
    };

    if (isEditing) {
      updateJob(jobData);
      navigate("/applications");
    } else {
      addJob(jobData);
      navigate("/");
    }
  };

  return (
    <div className="add-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">
            {isEditing ? "Edit Application" : "Add Application"}
          </h1>
          <p className="page-subtitle">
            {isEditing
              ? "Update the details for this job opportunity."
              : "Log a new job opportunity to track its progress."}
          </p>
        </div>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit} className="job-form">
          <div className="form-grid">
            {/* Company Name */}
            <div className="form-group">
              <label htmlFor="company">Company Name *</label>
              <input
                id="company"
                type="text"
                placeholder="e.g. Google"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                required
              />
            </div>

            {/* Position */}
            <div className="form-group">
              <label htmlFor="position">Job Position *</label>
              <input
                id="position"
                type="text"
                placeholder="e.g. Frontend Developer"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                required
              />
            </div>

            {/* Status */}
            <div className="form-group">
              <label htmlFor="status">Application Status</label>
              <select
                id="status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            {/* Applied Date */}
            <div className="form-group">
              <label htmlFor="appliedDate">Applied Date</label>
              <input
                id="appliedDate"
                type="date"
                value={appliedDate}
                onChange={(e) => setAppliedDate(e.target.value)}
                required
              />
            </div>

            {/* Location */}
            <div className="form-group">
              <label htmlFor="location">Location</label>
              <input
                id="location"
                type="text"
                placeholder="e.g. Bangalore, India or Remote"
                value={locationField}
                onChange={(e) => setLocationField(e.target.value)}
              />
            </div>

            {/* Job Type */}
            <div className="form-group">
              <label htmlFor="type">Job Type</label>
              <select
                id="type"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="Full-time">Full-time</option>
                <option value="Internship">Internship</option>
                <option value="Contract">Contract</option>
              </select>
            </div>

            {/* Optional Logo URL */}
            <div className="form-group full-width">
              <label htmlFor="logo">Company Logo URL (Optional)</label>
              <input
                id="logo"
                type="url"
                placeholder="https://... (Leave blank for automatic initial icon)"
                value={logo}
                onChange={(e) => setLogo(e.target.value)}
              />
            </div>
          </div>

          <p className="required-note">* Required fields</p>

          <div className="form-actions">
            <Link
              to={isEditing ? "/applications" : "/"}
              className="btn-secondary"
            >
              Cancel
            </Link>
            <button type="submit" className="btn-primary">
              {isEditing ? "Save" : "Add Application"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddApplication;
