export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          name: string
          role: 'member' | 'manager'
          created_at: string
        }
        Insert: {
          id: string
          email: string
          name: string
          role?: 'member' | 'manager'
          created_at?: string
        }
        Update: {
          id?: string
          email?: string
          name?: string
          role?: 'member' | 'manager'
          created_at?: string
        }
      }
      projects: {
        Row: {
          id: string
          name: string
          description: string
          owner_id: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          description: string
          owner_id: string
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string
          owner_id?: string
          created_at?: string
        }
      }
      project_members: {
        Row: {
          id: string
          project_id: string
          user_id: string
          role: 'member' | 'manager'
          joined_at: string
        }
        Insert: {
          id?: string
          project_id: string
          user_id: string
          role?: 'member' | 'manager'
          joined_at?: string
        }
        Update: {
          id?: string
          project_id?: string
          user_id?: string
          role?: 'member' | 'manager'
          joined_at?: string
        }
      }
      tasks: {
        Row: {
          id: string
          project_id: string
          assigned_to: string | null
          title: string
          description: string
          status: 'todo' | 'in-progress' | 'done'
          due_date: string | null
          created_at: string
        }
        Insert: {
          id?: string
          project_id: string
          assigned_to?: string | null
          title: string
          description: string
          status?: 'todo' | 'in-progress' | 'done'
          due_date?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          project_id?: string
          assigned_to?: string | null
          title?: string
          description?: string
          status?: 'todo' | 'in-progress' | 'done'
          due_date?: string | null
          created_at?: string
        }
      }
      messages: {
        Row: {
          id: string
          project_id: string
          sender_id: string
          content: string
          created_at: string
        }
        Insert: {
          id?: string
          project_id: string
          sender_id: string
          content: string
          created_at?: string
        }
        Update: {
          id?: string
          project_id?: string
          sender_id?: string
          content?: string
          created_at?: string
        }
      }
      notifications: {
        Row: {
          id: string
          user_id: string
          type: string
          message: string
          read: boolean
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          type: string
          message: string
          read?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          type?: string
          message?: string
          read?: boolean
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      user_role: 'member' | 'manager'
      task_status: 'todo' | 'in-progress' | 'done'
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}