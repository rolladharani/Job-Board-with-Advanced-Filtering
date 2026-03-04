import { useParams } from "react-router-dom"
import { useJobs } from "../hooks/useJobs"

const JobDetails = () => {
  const { id } = useParams()
  const { jobs } = useJobs()

  const job = jobs.find((j) => j.id === Number(id))

  if (!job) {
    return <div className="p-8">Job not found</div>
  }
const jobDescriptions: Record<string, string> = {
  "Senior Frontend Developer":
    "Lead the development of modern web applications using React and TypeScript. Work with designers and backend teams to deliver high-performance user interfaces.",

  "Junior React Developer":
    "Assist in building responsive UI components using React. Collaborate with senior developers while learning modern frontend development practices.",

  "Full Stack Developer":
    "Develop scalable web applications using React, Node.js, and databases. Handle both frontend interfaces and backend APIs.",

  "Frontend Engineer":
    "Build fast, accessible user interfaces using modern JavaScript frameworks. Improve performance and user experience across the platform.",

  "Backend Developer":
    "Design secure APIs and server-side services. Work with databases and cloud infrastructure to support scalable applications.",

  "Senior Software Engineer":
    "Design and implement large-scale systems, mentor junior engineers, and collaborate with cross-functional teams to deliver reliable software."
}
  return (
    <div className="p-10 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">{job.title}</h1>

      <p className="text-gray-600 mb-2">{job.location}</p>

      <div className="flex gap-3 mb-6">
        <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full">
          {job.jobType}
        </span>

        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full">
          ${job.salary}
        </span>
      </div>

      <p className="text-gray-700 leading-relaxed">
  {jobDescriptions[job.title] || 
  "Join our team to build modern, scalable software solutions while collaborating with talented engineers."}
</p>

      <button className="mt-6 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
        Apply Now
      </button>
    </div>
  )
}

export default JobDetails