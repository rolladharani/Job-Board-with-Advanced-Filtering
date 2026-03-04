export type JobType = "Remote" | "Hybrid" | "Onsite"

export type ExperienceLevel =
  | "Internship"
  | "Junior"
  | "Mid"
  | "Senior"

export interface Job {
  id: number
  title: string
  companyId: number
  location: string
  jobType: JobType
  salary: number
  experienceLevel: ExperienceLevel
  skills: string[]
  postedDate: string
}

export interface Company {
  id: number
  name: string
  size: string
  description: string
}