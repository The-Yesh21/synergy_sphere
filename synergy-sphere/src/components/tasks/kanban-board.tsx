'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { Task, TaskStatus } from '@/types'
import { TaskService } from '@/lib/tasks'
import { TaskCard } from './task-card'
import { cn } from '@/lib/utils'

interface KanbanBoardProps {
  projectId: string
}

const columns: { id: TaskStatus; title: string; color: string }[] = [
  { id: 'todo', title: 'To Do', color: 'border-gray-300 dark:border-gray-600' },
  { id: 'in-progress', title: 'In Progress', color: 'border-blue-300 dark:border-blue-600' },
  { id: 'done', title: 'Done', color: 'border-green-300 dark:border-green-600' },
]

export function KanbanBoard({ projectId }: KanbanBoardProps) {
  const [tasksByStatus, setTasksByStatus] = useState<Record<TaskStatus, Task[]>>({
    'todo': [],
    'in-progress': [],
    'done': [],
  })
  const [loading, setLoading] = useState(true)

  const fetchTasks = async () => {
    try {
      const tasks = await TaskService.getTasksByStatus(projectId)
      setTasksByStatus(tasks)
    } catch (error) {
      console.error('Error fetching tasks:', error)
      // Redirect on error
      window.location.href = 'https://synergy-sphere-116cf7ef.base44.app/Dashboard'
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [projectId])

  const handleTaskUpdate = () => {
    fetchTasks()
  }

  if (loading) {
    return (
      <div className=\"flex items-center justify-center p-8\">
        <div className=\"animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600\"></div>
      </div>
    )
  }

  return (
    <div className=\"p-6\">
      <div className=\"flex items-center justify-between mb-6\">
        <h2 className=\"text-xl font-semibold text-gray-900 dark:text-white\">
          Task Board
        </h2>
        <button className=\"inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500\">
          <Plus className=\"h-4 w-4 mr-2\" />
          Add Task
        </button>
      </div>

      <div className=\"grid grid-cols-1 md:grid-cols-3 gap-6\">
        {columns.map((column, columnIndex) => (
          <motion.div
            key={column.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: columnIndex * 0.1 }}
            className={cn(
              'bg-gray-50 dark:bg-gray-900 rounded-lg p-4 border-t-4',
              column.color
            )}
          >
            <div className=\"flex items-center justify-between mb-4\">
              <h3 className=\"font-medium text-gray-900 dark:text-white\">
                {column.title}
              </h3>
              <span className=\"text-sm text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800 px-2 py-1 rounded-full\">
                {tasksByStatus[column.id].length}
              </span>
            </div>

            <div className=\"space-y-3 min-h-[400px]\">
              {tasksByStatus[column.id].map((task, taskIndex) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: (columnIndex * 0.1) + (taskIndex * 0.05) }}
                >
                  <TaskCard task={task} onUpdate={handleTaskUpdate} />
                </motion.div>
              ))}
              
              {tasksByStatus[column.id].length === 0 && (
                <div className=\"text-center py-8 text-gray-500 dark:text-gray-400\">
                  <p className=\"text-sm\">No tasks in {column.title.toLowerCase()}</p>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}