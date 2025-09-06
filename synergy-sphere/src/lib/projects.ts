import { supabase } from './supabase'
import { Project, ProjectMember } from '@/types'

export class ProjectService {
  static async createProject(data: {
    name: string
    description: string
    owner_id: string
  }): Promise<Project> {
    const { data: project, error } = await supabase
      .from('projects')
      .insert([data])
      .select(`
        *,
        owner:users!projects_owner_id_fkey(*)
      `)
      .single()

    if (error) throw error
    return project
  }

  static async getUserProjects(userId: string): Promise<Project[]> {
    const { data: projects, error } = await supabase
      .from('projects')
      .select(`
        *,
        owner:users!projects_owner_id_fkey(*),
        members:project_members(
          *,
          user:users(*)
        )
      `)
      .or(`owner_id.eq.${userId},project_members.user_id.eq.${userId}`)

    if (error) throw error
    return projects || []
  }

  static async getProject(projectId: string): Promise<Project> {
    const { data: project, error } = await supabase
      .from('projects')
      .select(`
        *,
        owner:users!projects_owner_id_fkey(*),
        members:project_members(
          *,
          user:users(*)
        )
      `)
      .eq('id', projectId)
      .single()

    if (error) throw error
    return project
  }

  static async updateProject(
    projectId: string,
    updates: Partial<Pick<Project, 'name' | 'description'>>
  ): Promise<Project> {
    const { data: project, error } = await supabase
      .from('projects')
      .update(updates)
      .eq('id', projectId)
      .select(`
        *,
        owner:users!projects_owner_id_fkey(*),
        members:project_members(
          *,
          user:users(*)
        )
      `)
      .single()

    if (error) throw error
    return project
  }

  static async deleteProject(projectId: string): Promise<void> {
    const { error } = await supabase
      .from('projects')
      .delete()
      .eq('id', projectId)

    if (error) throw error
  }

  static async addMember(data: {
    project_id: string
    user_id: string
    role?: 'member' | 'manager'
  }): Promise<ProjectMember> {
    const { data: member, error } = await supabase
      .from('project_members')
      .insert([{ ...data, role: data.role || 'member' }])
      .select(`
        *,
        user:users(*),
        project:projects(*)
      `)
      .single()

    if (error) throw error
    return member
  }

  static async removeMember(memberId: string): Promise<void> {
    const { error } = await supabase
      .from('project_members')
      .delete()
      .eq('id', memberId)

    if (error) throw error
  }

  static async updateMemberRole(
    memberId: string,
    role: 'member' | 'manager'
  ): Promise<ProjectMember> {
    const { data: member, error } = await supabase
      .from('project_members')
      .update({ role })
      .eq('id', memberId)
      .select(`
        *,
        user:users(*),
        project:projects(*)
      `)
      .single()

    if (error) throw error
    return member
  }
}