# Supabase Setup Guide for SynergySphere

## Prerequisites
1. Create a Supabase account at https://supabase.com
2. Create a new project in Supabase

## Database Setup

### Step 1: Create the Database Schema
1. Go to your Supabase project dashboard
2. Navigate to the SQL Editor
3. Run the contents of `schema.sql` to create all tables and functions

### Step 2: Configure Row Level Security
1. In the SQL Editor, run the contents of `rls-policies.sql`
2. This will enable RLS and create security policies for all tables

### Step 3: Configure Authentication
1. Go to Authentication → Settings in your Supabase dashboard
2. Enable email/password authentication
3. Optional: Configure OAuth providers (Google, GitHub, etc.)
4. Set up email templates for confirmation and password reset

### Step 4: Environment Variables
1. Copy `.env.local.example` to `.env.local`
2. Fill in your Supabase project details:
   - `NEXT_PUBLIC_SUPABASE_URL`: Your project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your project's anonymous/public key
   - `SUPABASE_SERVICE_ROLE_KEY`: Your service role key (for server-side operations)

### Step 5: Seed Data (Optional)
1. After setting up authentication and creating your first user account
2. Replace the user ID in `seed-data.sql` with your actual user ID
3. Run the seed data script to populate sample projects, tasks, and messages

## Important Notes

- The `users` table automatically syncs with Supabase Auth users via a trigger
- RLS policies ensure users can only access data they have permission to see
- All tables have proper indexes for optimal query performance
- The schema supports real-time subscriptions for live updates

## Testing the Setup

1. Start your Next.js development server: `npm run dev`
2. Try registering a new user
3. Verify that a corresponding record is created in the `users` table
4. Test creating projects, tasks, and messages through the app interface