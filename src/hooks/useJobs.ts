import useSWR from "swr"
import data from "../data/mock-data.json"
import type { Job } from "../types/job"

const fetcher = () => {
  return new Promise<{ jobs: Job[] }>((resolve) => {
    setTimeout(() => {
      resolve({ jobs: data.jobs as Job[] })
    }, 500)
  })
}

export const useJobs = () => {
  const { data, error, isLoading } = useSWR("jobs", fetcher)

  return {
    jobs: data?.jobs || [],
    isLoading,
    isError: error
  }
}