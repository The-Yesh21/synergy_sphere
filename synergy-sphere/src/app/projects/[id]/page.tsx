'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { ArrowLeft, Users, Settings, MessageSquare } from 'lucide-react'
import { AuthGuard } from '@/components/auth/auth-guard'
import { Project } from '@/types'
import { ProjectService } from '@/lib/projects'
import { KanbanBoard } from '@/components/tasks/kanban-board'
import Link from 'next/link'

export default function ProjectDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [project, setProject] = useState<Project | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'tasks' | 'team' | 'messages'>('tasks')

  const projectId = params.id as string

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const projectData = await ProjectService.getProject(projectId)
        setProject(projectData)
      } catch (error) {
        console.error('Error fetching project:', error)
        // Redirect to external dashboard on error
        window.location.href = 'https://synergy-sphere-116cf7ef.base44.app/Dashboard'
      } finally {
        setLoading(false)
      }
    }

    if (projectId) {
      fetchProject()
    }
  }, [projectId])

  if (loading) {
    return (
      <AuthGuard>
        <div className=\"min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center\">
          <div className=\"animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600\"></div>
        </div>
      </AuthGuard>
    )
  }

  if (!project) {
    return (
      <AuthGuard>
        <div className=\"min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center\">
          <div className=\"text-center\">
            <h2 className=\"text-xl font-semibold text-gray-900 dark:text-white mb-2\">
              Project not found
            </h2>
            <p className=\"text-gray-600 dark:text-gray-400 mb-4\">
              The project you're looking for doesn't exist or you don't have access to it.
            </p>
            <Link
              href=\"/projects\"
              className=\"inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700\"
            >
              Back to Projects
            </Link>
          </div>
        </div>
      </AuthGuard>
    )
  }

  return (
    <AuthGuard>
      <div className=\"min-h-screen bg-gray-50 dark:bg-gray-900\">
        {/* Header */}
        <header className=\"bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700\">
          <div className=\"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8\">
            <div className=\"flex items-center justify-between py-4\">
              <div className=\"flex items-center space-x-4\">
                <button
                  onClick={() => router.back()}
                  className=\"p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white rounded-md hover:bg-gray-100 dark:hover:bg-gray-700\"
                >
                  <ArrowLeft className=\"h-5 w-5\" />
                </button>
                <div>
                  <h1 className=\"text-xl font-semibold text-gray-900 dark:text-white\">
                    {project.name}
                  </h1>
                  <p className=\"text-sm text-gray-600 dark:text-gray-400\">
                    {project.description}
                  </p>
                </div>
              </div>
              
              <div className=\"flex items-center space-x-2\">
                <span className=\"text-sm text-gray-600 dark:text-gray-400\">
                  {project.members?.length || 0} members
                </span>
                <button className=\"p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white rounded-md hover:bg-gray-100 dark:hover:bg-gray-700\">
                  <Settings className=\"h-5 w-5\" />
                </button>
              </div>
            </div>
            
            {/* Tabs */}
            <div className=\"flex space-x-8\">
              {[
                { id: 'tasks', label: 'Tasks', icon: null },
                { id: 'team', label: 'Team', icon: Users },
                { id: 'messages', label: 'Messages', icon: MessageSquare },
              ].map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center space-x-2 px-1 py-4 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                        : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                  >
                    {Icon && <Icon className=\"h-4 w-4\" />}
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </header>

        {/* Content */}
        <main className=\"max-w-7xl mx-auto\">
          {activeTab === 'tasks' && (
            <motion.div
              key=\"tasks\"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <KanbanBoard projectId={projectId} />
            </motion.div>
          )}
          
          {activeTab === 'team' && (
            <motion.div
              key=\"team\"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className=\"p-6\"
            >
              <div className=\"bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6\">
                <h3 className=\"text-lg font-semibold text-gray-900 dark:text-white mb-4\">
                  Team Members
                </h3>
                
                {project.members && project.members.length > 0 ? (
                  <div className=\"space-y-3\">
                    {project.members.map((member) => (
                      <div key={member.id} className=\"flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg\">
                        <div className=\"flex items-center space-x-3\">
                          <div className=\"w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center\">
                            <span className=\"text-sm font-medium text-blue-600 dark:text-blue-400\">
                              {member.user?.name?.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div>
                            <p className=\"text-sm font-medium text-gray-900 dark:text-white\">
                              {member.user?.name}
                            </p>
                            <p className=\"text-xs text-gray-600 dark:text-gray-400\">
                              {member.user?.email}
                            </p>
                          </div>
                        </div>
                        <span className=\"text-xs px-2 py-1 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-full\">
                          {member.role}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className=\"text-gray-600 dark:text-gray-400\">No team members yet.</p>
                )}
              </div>
            </motion.div>
          )}
          
          {activeTab === 'messages' && (
            <motion.div
              key=\"messages\"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className=\"p-6\"
            >
              <div className=\"bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6\">
                <h3 className=\"text-lg font-semibold text-gray-900 dark:text-white mb-4\">
                  Project Messages
                </h3>
                <div className=\"text-center py-8\">
                  <MessageSquare className=\"mx-auto h-12 w-12 text-gray-400 mb-4\" />
                  <h4 className=\"text-sm font-medium text-gray-900 dark:text-white mb-2\">
                    Messages coming soon
                  </h4>
                  <p className=\"text-sm text-gray-600 dark:text-gray-400\">
                    Real-time messaging will be available in the next update.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </main>
      </div>
    </AuthGuard>
  )
}