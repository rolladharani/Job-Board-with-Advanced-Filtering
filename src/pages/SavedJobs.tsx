import { useEffect, useState } from "react"
import JobCard from "../components/JobCard"
import { useJobs } from "../hooks/useJobs"

const SavedJobs = () => {
const { jobs } = useJobs()
const [savedIds, setSavedIds] = useState<number[]>([])

useEffect(() => {
const saved = JSON.parse(localStorage.getItem("bookmarkedJobs") || "[]")
setSavedIds(saved)
}, [])

const savedJobs = jobs.filter((job) => savedIds.includes(job.id))

return ( <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-8"> <h1 className="text-4xl font-bold mb-6">Saved Jobs</h1>

  {savedJobs.length === 0 ? (
    <p className="text-gray-500">No bookmarked jobs yet.</p>
  ) : (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {savedJobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  )}
</div>

)
}

export default SavedJobs
