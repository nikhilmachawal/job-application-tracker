import { useState } from 'react'
import { useJobs } from '../context/JobsContext'
import { useNavigate, Link } from 'react-router-dom'
import './AddApplication.css'

const AddApplication = () => {
  const { addJob } = useJobs()
  const navigate = useNavigate()

  // Default today's date in YYYY-MM-DD format for the date input
  const today = new Date().toISOString().split("T")[0]

  const [company, setCompany] = useState("")
  const [position, setPosition] = useState("")
  const [location, setLocation] = useState("")
  const [type, setType] = useState("Full-time")
  const [status, setStatus] = useState("Applied")
  const [appliedDate, setAppliedDate] = useState(today)
  const [logo, setLogo] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()

    const formattedDate = new Date(appliedDate).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })

    const newJob = {
      id: Date.now(),
      company: company.trim(),
      position: position.trim(),
      location: location.trim() || "Remote",
      type,
      status,
      appliedDate: formattedDate,
      logo: logo.trim(),
    }

    addJob(newJob)
    navigate("/")
  }

  return (
    <div className="add-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Add Application</h1>
          <p className="page-subtitle">
            Log a new job opportunity to track its progress.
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
                value={location}
                onChange={(e) => setLocation(e.target.value)}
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
            <Link to="/" className="btn-secondary">
              Cancel
            </Link>
            <button type="submit" className="btn-primary">
              Save Application
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddApplication
