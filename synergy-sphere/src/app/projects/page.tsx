import { AuthGuard } from '@/components/auth/auth-guard'
import { ProjectList } from '@/components/projects/project-list'

export default function ProjectsPage() {
  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <ProjectList />
      </div>
    </AuthGuard>
  )
}