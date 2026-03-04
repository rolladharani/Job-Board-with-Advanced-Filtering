import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import SavedJobs from "./pages/SavedJobs"
import JobDetails from "./pages/JobDetails"
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/tracker" element={<SavedJobs />} />
    <Route path="/job/:id" element={<JobDetails />} />
    </Routes>
  )
}

export default App