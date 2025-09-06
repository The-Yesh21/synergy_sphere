import { supabase } from './supabase'
import { Task, TaskStatus } from '@/types'

export class TaskService {
  static async createTask(data: {
    project_id: string
    title: string
    description: string
    assigned_to?: string
    due_date?: string
    status?: TaskStatus
  }): Promise<Task> {
    const { data: task, error } = await supabase
      .from('tasks')
      .insert([{ ...data, status: data.status || 'todo' }])
      .select(`
        *,
        project:projects(*),
        assignee:users!tasks_assigned_to_fkey(*)
      `)
      .single()

    if (error) throw error
    return task
  }

  static async getProjectTasks(projectId: string): Promise<Task[]> {
    const { data: tasks, error } = await supabase
      .from('tasks')
      .select(`
        *,
        project:projects(*),
        assignee:users!tasks_assigned_to_fkey(*)
      `)
      .eq('project_id', projectId)
      .order('created_at', { ascending: false })

    if (error) throw error
    return tasks || []
  }

  static async getUserTasks(userId: string): Promise<Task[]> {
    const { data: tasks, error } = await supabase
      .from('tasks')
      .select(`
        *,
        project:projects(*),
        assignee:users!tasks_assigned_to_fkey(*)
      `)
      .eq('assigned_to', userId)
      .order('created_at', { ascending: false })

    if (error) throw error
    return tasks || []
  }

  static async updateTask(
    taskId: string,
    updates: Partial<Pick<Task, 'title' | 'description' | 'status' | 'assigned_to' | 'due_date'>>
  ): Promise<Task> {
    const { data: task, error } = await supabase
      .from('tasks')
      .update(updates)
      .eq('id', taskId)
      .select(`
        *,
        project:projects(*),
        assignee:users!tasks_assigned_to_fkey(*)
      `)
      .single()

    if (error) throw error
    return task
  }

  static async updateTaskStatus(taskId: string, status: TaskStatus): Promise<Task> {
    return this.updateTask(taskId, { status })
  }

  static async deleteTask(taskId: string): Promise<void> {
    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', taskId)

    if (error) throw error
  }

  static async getTasksByStatus(projectId: string): Promise<Record<TaskStatus, Task[]>> {
    const tasks = await this.getProjectTasks(projectId)
    
    return {
      'todo': tasks.filter(task => task.status === 'todo'),
      'in-progress': tasks.filter(task => task.status === 'in-progress'),
      'done': tasks.filter(task => task.status === 'done'),
    }
  }
}