//         import { useState,useEffect } from "react"
//         import JobCard from "../components/JobCard"
//         import { useJobs } from "../hooks/useJobs"
//         // import { Link } from "react-router-dom"
//         const Home = () => {
//         const { jobs, isLoading } = useJobs()
//         const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
//         const [selectedJobType, setSelectedJobType] = useState<string | null>(null)
//         const [minSalary, setMinSalary] = useState<number | "">("")
//         const [maxSalary, setMaxSalary] = useState<number | "">("")
//         const [searchTerm, setSearchTerm] = useState("")
//         const [sortOption, setSortOption] = useState<string | null>(null)
//         const [currentPage, setCurrentPage] = useState(1)
//         useEffect(() => {
//         setCurrentPage(1)
//         }, [selectedJobType, minSalary, maxSalary, searchTerm, sortOption])
//         const jobsPerPage = 6
//         if (isLoading) {
//             return <div className="p-8 text-xl">Loading jobs...</div>
//         }
//         const filteredJobs = jobs.filter((job) => {
//         const matchesJobType = selectedJobType
//             ? job.jobType === selectedJobType
//             : true

//         const matchesMinSalary =
//             minSalary !== "" ? job.salary >= minSalary : true

//         const matchesMaxSalary =
//             maxSalary !== "" ? job.salary <= maxSalary : true

//         const matchesSearch =
//             job.title.toLowerCase().includes(searchTerm.toLowerCase())

//         return (
//             matchesJobType &&
//             matchesMinSalary &&
//             matchesMaxSalary &&
//             matchesSearch
//         )
//         })
//         const sortedJobs = [...filteredJobs]

//         if (sortOption === "salary-desc") {
//         sortedJobs.sort((a, b) => b.salary - a.salary)
//         }
//         const indexOfLastJob = currentPage * jobsPerPage
//         const indexOfFirstJob = indexOfLastJob - jobsPerPage
//         const paginatedJobs = sortedJobs.slice(indexOfFirstJob, indexOfLastJob)

//         const totalPages = Math.ceil(sortedJobs.length / jobsPerPage)
//         const handleClearAll = () => {
//   setSelectedJobType(null)
//   setMinSalary("")
//   setMaxSalary("")
//   setSearchTerm("")
//   setSortOption(null)
//   setCurrentPage(1)
// }
//         return (
            
//                 <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-8">
//            <div className="flex items-center justify-between mb-6">
//   <h1 className="text-4xl font-extrabold tracking-tight text-slate-800">
//     Job Listings
//   </h1>

//   <a
//     href="/tracker"
//     className="px-5 py-2 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition-all"
//   >
//     View Saved Jobs
//   </a>
// </div>
//             {/* View Toggle Buttons */}
//         <div className="relative inline-flex bg-gray-200 rounded-2xl p-1 mb-6">

//   {/* Sliding Background */}
//   <div
//     className={`absolute top-1 bottom-1 w-1/2 rounded-xl bg-indigo-600 transition-all duration-300 ${
//       viewMode === "grid" ? "left-1" : "left-1/2"
//     }`}
//   ></div>

//   {/* Grid Button */}
//   <button
//     data-testid="grid-view-btn"
//     onClick={() => setViewMode("grid")}
//     className={`relative z-10 px-6 py-2 rounded-xl transition-all ${
//       viewMode === "grid"
//         ? "text-white"
//         : "text-gray-600"
//     }`}
//   >
//     Grid
//   </button>

//   {/* List Button */}
//   <button
//     data-testid="list-view-btn"
//     onClick={() => setViewMode("list")}
//     className={`relative z-10 px-6 py-2 rounded-xl transition-all ${
//       viewMode === "list"
//         ? "text-white"
//         : "text-gray-600"
//     }`}
//   >
//     List
//   </button>

// </div>
//     {/* Job Type Filters */}
//    <div className="flex flex-wrap gap-3 mb-6 sm:flex-row flex-col sm:items-center">
//   {["Remote", "Hybrid", "Onsite"].map((type) => (
//     <button
//       key={type}
//       onClick={() => setSelectedJobType(type)}
//       className={`px-4 py-2 rounded-lg text-white transition-all ${
//         selectedJobType === type
//           ? type === "Remote"
//             ? "bg-blue-500"
//             : type === "Hybrid"
//             ? "bg-purple-500"
//             : "bg-green-500"
//           : "bg-gray-500 hover:bg-gray-600"
//       }`}
//     >
//       {type}
//     </button>
//   ))}

// <button
//   data-testid="clear-filters-btn"
//   onClick={handleClearAll}
//   className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-all"
// >
//   Clear All
// </button>
// </div>
//     {/* Salary Range Filters */}
//     <div className="flex flex-col sm:flex-row gap-4 mb-6 max-w-xl">
// <input
//   type="number"
//   placeholder="Min Salary"
//   value={minSalary}
//   onChange={(e) =>
//     setMinSalary(e.target.value ? Number(e.target.value) : "")
//   }
//   className="w-full sm:w-60 px-5 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
// />

// <input
//   type="number"
//   placeholder="Max Salary"
//   value={maxSalary}
//   onChange={(e) =>
//     setMaxSalary(e.target.value ? Number(e.target.value) : "")
//   }
//   className="w-full sm:w-60 px-5 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
// />
// </div>
// <div className="mb-6">
//   <input
//     type="text"
//     placeholder="Search by job title..."
//     value={searchTerm}
//     onChange={(e) => setSearchTerm(e.target.value)}
//     className="w-full max-w-md px-5 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
//   />
// </div>
// <div className="mb-6">
//   <button
//     data-testid="sort-salary-desc"
//     onClick={() => setSortOption("salary-desc")}
//     className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition-all"
//   >
//     Sort by Salary (High → Low)
//   </button>
// </div>
// <p className="text-gray-700 font-medium mb-4">
//   Showing <span className="text-indigo-600">{sortedJobs.length}</span> jobs
// </p>
//             <div
//                 data-testid="job-list-container"
//                 data-view-mode={viewMode}
//                 className={
//                 viewMode === "grid"
//                     ? "grid gap-6 md:grid-cols-2 xl:grid-cols-3"
//                     : "flex flex-col gap-6"
//                 }
//             >
//                 {paginatedJobs.length === 0 ? (
//   <div className="col-span-full text-center py-16">
//     <h2 className="text-2xl font-semibold text-gray-700 mb-3">
//       No jobs found
//     </h2>
//     <p className="text-gray-500 mb-6">
//       Try adjusting your filters or search term.
//     </p>

//     <button
//       onClick={handleClearAll}
//       className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all"
//     >
//       Reset Filters
//     </button>
//   </div>
// ) : (
//   paginatedJobs.map((job) => (
//     <JobCard key={job.id} job={job} />
//   ))
// )}
//             </div>
//                     <div className="flex gap-3 justify-center mt-8">
//         {Array.from({ length: totalPages }).map((_, index) => (
//             <button
//             key={index}
//             onClick={() => setCurrentPage(index + 1)}
//             className={`px-4 py-2 rounded-lg transition-all ${
//                 currentPage === index + 1
//                 ? "bg-indigo-600 text-white"
//                 : "bg-gray-300 text-gray-700 hover:bg-gray-400"
//             }`}
//             >
//             {index + 1}
//             </button>
//         ))}
//         </div>
//             </div>
//         )
//         }

//         export default Home

import { useState, useEffect } from "react"
import JobCard from "../components/JobCard"
import { useJobs } from "../hooks/useJobs"
import { Link } from "react-router-dom"
import ReactSlider from "react-slider"

const Home = () => {

  const { jobs, isLoading } = useJobs()

  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [selectedJobType, setSelectedJobType] = useState<string | null>(null)

  const [minSalary, setMinSalary] = useState<number>(0)
  const [maxSalary, setMaxSalary] = useState<number>(200000)

  const [searchTerm, setSearchTerm] = useState("")
  const [sortOption, setSortOption] = useState<string | null>(null)

  const [selectedSkills, setSelectedSkills] = useState<string[]>([])

  const [currentPage, setCurrentPage] = useState(1)

  const jobsPerPage = 6

  useEffect(() => {
    setCurrentPage(1)
  }, [selectedJobType, minSalary, maxSalary, searchTerm, sortOption, selectedSkills])

  if (isLoading) {
    return <div className="p-8 text-xl">Loading jobs...</div>
  }

  const allSkills = [
    "React",
    "TypeScript",
    "Node.js",
    "Python",
    "Docker",
    "AWS",
    "Java",
    "SQL"
  ]

  const filteredJobs = jobs.filter((job) => {

    const matchesJobType = selectedJobType
      ? job.jobType === selectedJobType
      : true

    const matchesSalary =
      job.salary >= minSalary && job.salary <= maxSalary

    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesSkills =
      selectedSkills.length > 0
        ? selectedSkills.every(skill => job.skills.includes(skill))
        : true

    return (
      matchesJobType &&
      matchesSalary &&
      matchesSearch &&
      matchesSkills
    )
  })

  const sortedJobs = [...filteredJobs]

  if (sortOption === "salary-desc") {
    sortedJobs.sort((a, b) => b.salary - a.salary)
  }

  const indexOfLastJob = currentPage * jobsPerPage
  const indexOfFirstJob = indexOfLastJob - jobsPerPage
  const paginatedJobs = sortedJobs.slice(indexOfFirstJob, indexOfLastJob)

  const totalPages = Math.ceil(sortedJobs.length / jobsPerPage)

  const handleClearAll = () => {
    setSelectedJobType(null)
    setMinSalary(0)
    setMaxSalary(200000)
    setSearchTerm("")
    setSortOption(null)
    setSelectedSkills([])
    setCurrentPage(1)
  }

  return (

<div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-8">

{/* Header */}

<div className="flex items-center justify-between mb-6">

<h1 className="text-4xl font-extrabold text-slate-800">
Job Listings
</h1>

<Link
to="/tracker"
className="px-5 py-2 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700"
>
View Saved Jobs
</Link>

</div>

{/* View Toggle */}

<div className="relative inline-flex bg-gray-200 rounded-2xl p-1 mb-6">

<div
className={`absolute top-1 bottom-1 w-1/2 rounded-xl bg-indigo-600 transition-all ${
viewMode === "grid" ? "left-1" : "left-1/2"
}`}
></div>

<button
data-testid="grid-view-btn"
onClick={() => setViewMode("grid")}
className={`relative z-10 px-6 py-2 rounded-xl ${
viewMode === "grid" ? "text-white" : "text-gray-600"
}`}
>
Grid
</button>

<button
data-testid="list-view-btn"
onClick={() => setViewMode("list")}
className={`relative z-10 px-6 py-2 rounded-xl ${
viewMode === "list" ? "text-white" : "text-gray-600"
}`}
>
List
</button>

</div>

{/* Job Type Filters */}

<div className="flex flex-wrap gap-3 mb-6">

{["Remote","Hybrid","Onsite"].map((type)=>(

<button
key={type}
onClick={()=>setSelectedJobType(type)}
className={`px-4 py-2 rounded-lg text-white ${
selectedJobType === type
? "bg-indigo-600"
: "bg-gray-500"
}`}
>
{type}
</button>

))}

<button
data-testid="clear-filters-btn"
onClick={handleClearAll}
className="px-4 py-2 bg-gray-700 text-white rounded-lg"
>
Clear All
</button>

</div>

{/* Skills Filter */}

<div className="mb-6">

<label className="block font-semibold mb-2">
Filter by Skills
</label>

<select
multiple
data-testid="filter-skills"
className="w-full max-w-md p-3 border rounded-xl"
onChange={(e)=>{
const options = Array.from(e.target.selectedOptions).map(
(option)=>option.value
)
setSelectedSkills(options)
}}
>

{allSkills.map((skill)=>(
<option key={skill} value={skill}>
{skill}
</option>
))}

</select>

</div>

{/* Salary Slider */}

<div className="mb-8">

<label className="block font-semibold mb-3">
Salary Range
</label>

<ReactSlider
data-testid="filter-salary-slider"
className="w-full max-w-md h-3 bg-gray-300 rounded-lg"
thumbClassName="h-5 w-5 bg-indigo-600 rounded-full cursor-pointer"
trackClassName="bg-indigo-500 h-3 rounded-lg"
min={0}
max={200000}
step={5000}
value={[minSalary,maxSalary]}
onChange={(values)=>{
setMinSalary(values[0])
setMaxSalary(values[1])
}}
/>

<p className="mt-2 text-gray-700">
${minSalary} - ${maxSalary}
</p>

</div>

{/* Search */}

<div className="mb-6">

<input
data-testid="search-input"
type="text"
placeholder="Search by job title..."
value={searchTerm}
onChange={(e)=>setSearchTerm(e.target.value)}
className="w-full max-w-md px-5 py-3 border rounded-xl"
/>

</div>

{/* Sort */}

<div className="mb-6">

<button
data-testid="sort-salary-desc"
onClick={()=>setSortOption("salary-desc")}
className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
>
Sort by Salary (High → Low)
</button>

</div>

{/* Job List */}

<div
data-testid="job-list-container"
data-view-mode={viewMode}
className={
viewMode==="grid"
? "grid gap-6 md:grid-cols-2 xl:grid-cols-3"
: "flex flex-col gap-6"
}
>

{paginatedJobs.map((job)=>(
<JobCard key={job.id} job={job}/>
))}

</div>

{/* Pagination */}

<div
data-testid="pagination-controls"
className="flex gap-3 justify-center mt-8"
>

<button
data-testid="pagination-next"
onClick={()=>
currentPage<totalPages && setCurrentPage(currentPage+1)
}
className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
>
Next
</button>

{Array.from({length:totalPages}).map((_,index)=>(

<button
key={index}
onClick={()=>setCurrentPage(index+1)}
className={`px-4 py-2 rounded-lg ${
currentPage===index+1
? "bg-indigo-600 text-white"
: "bg-gray-300"
}`}
>
{index+1}
</button>

))}

</div>

</div>

  )
}

export default Home