import { useState, useEffect } from "react"
import type { Job } from "../types/job"
import { Link } from "react-router-dom"

interface JobCardProps {
  job: Job
}

const JobCard = ({ job }: JobCardProps) => {

  const [saved, setSaved] = useState(false)

  useEffect(() => {
    
    const savedJobs = JSON.parse(localStorage.getItem("bookmarkedJobs") || "[]") 
    setSaved(savedJobs.includes(job.id))
  }, [job.id])

  const toggleSave = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    
    const savedJobs = JSON.parse(localStorage.getItem("bookmarkedJobs") || "[]") 

    if (savedJobs.includes(job.id)) {
      const updated = savedJobs.filter((id: number) => id !== job.id)
      
      localStorage.setItem("bookmarkedJobs", JSON.stringify(updated)) 
      setSaved(false)
    } else {
      savedJobs.push(job.id)
      
      localStorage.setItem("bookmarkedJobs", JSON.stringify(savedJobs)) 
      setSaved(true)
    }
  }

  return (
    <Link to={`/job/${job.id}`}>
      <div
        data-testid={`job-card-${job.id}`}
        className="relative bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all duration-300 cursor-pointer"
      >

        <button
          data-testid={`bookmark-btn-${job.id}`}
          data-bookmarked={saved}
          onClick={toggleSave}
          className="absolute top-4 right-4 text-xl">
          {saved ? "❤️" : "🤍"} 
        </button>

        <h2 className="text-xl font-semibold text-gray-800">
          {job.title}
        </h2>

        <p className="text-gray-500 mt-1">{job.location}</p>

        <div className="flex items-center gap-4 mt-3 text-sm">
          <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full">
            {job.jobType}
          </span>

          <span
            data-testid="job-salary"
            className="px-3 py-1 bg-green-100 text-green-700 rounded-full"
          >
            ${job.salary}
          </span>
        </div>

      </div>
    </Link>
  )
}

export default JobCard