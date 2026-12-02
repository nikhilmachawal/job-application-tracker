import { createContext, useContext, useEffect, useState } from "react";
import { initialJobs } from "../data/initialJobs";

// 1. Create the Context
const JobsContext = createContext()

// 2. Create the Provider component
export function JobsProvider({ children }) {
    // Load from localstorage first, if empty, fallback to initialJobs
    const [jobs, setJobs] = useState(() => {
        const savedJobs = localStorage.getItem("jobTracker_jobs")
        return savedJobs ? JSON.parse(savedJobs) : initialJobs
    })

    // Automatically save to localstorage whenever 'jobs' changes
    useEffect(() => {
        localStorage.setItem("jobTracker_jobs", JSON.stringify(jobs))
    }, [jobs])

    // Helper functions to modify jobs cleanly from any page
    const addJob = (newJob) => {
        setJobs((prevJobs) => [newJob, ...prevJobs])
    }

    const deleteJob = (id) => {
        setJobs((prevJobs) => prevJobs.filter((job) => job.id !== id))
    }

    const updateJob = (updatedJob) => {
        setJobs((prevJobs) =>
          prevJobs.map((job) => (job.id === updatedJob.id ? updatedJob : job))
        )
      }

    const updateJobStatus = (id, newStatus) => {
        setJobs((prevJobs) => 
            prevJobs.map((job) => job.id === id ? { ...job, status: newStatus } : job)
        )
    }

    const resetJobs = () => {
        setJobs(initialJobs)
        localStorage.setItem("jobTracker_jobs", JSON.stringify(initialJobs))
    }

    const clearJobs = () => {
        setJobs([]);
        localStorage.setItem("jobTracker_jobs", JSON.stringify([]));
    }

    return (
        <JobsContext.Provider 
            value={{ jobs, addJob, deleteJob, updateJob, updateJobStatus, resetJobs, clearJobs }}
        >
            {children}
        </JobsContext.Provider>
    )
}

// 3. Custom hook for easy access in any component
export function useJobs() {
    return useContext(JobsContext)
}