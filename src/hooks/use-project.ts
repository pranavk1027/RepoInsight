
import { api } from '@/trpc/react'
import React from 'react'
import { useLocalStorage } from 'usehooks-ts'

const useProject = () => {
  const { data: projects } = api.project.getProjects.useQuery()
  const [projectId, setProjectId] = useLocalStorage('RepoInsight-id', '')
  const project = projects?.find(project => project.id === projectId)

  return {
    projects,
    project, 
    projectId,
    setProjectId
  }
}

export default useProject


// we can use this hook anywhere to get the 
// project detail and fx(setProjectId)