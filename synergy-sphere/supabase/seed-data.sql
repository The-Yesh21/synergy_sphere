-- Note: Run this after user authentication is set up
-- This script provides sample data for testing

-- Insert sample projects (these will be created through the app after authentication)
-- Sample project 1
INSERT INTO public.projects (id, name, description, owner_id) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'SynergySphere Development', 'Building the ultimate team collaboration platform', '550e8400-e29b-41d4-a716-446655440000');

-- Sample project 2
INSERT INTO public.projects (id, name, description, owner_id) VALUES
('550e8400-e29b-41d4-a716-446655440002', 'Marketing Campaign Q4', 'Launch campaign for Q4 product release', '550e8400-e29b-41d4-a716-446655440000');

-- Sample project members
INSERT INTO public.project_members (project_id, user_id, role) VALUES
('550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440000', 'manager'),
('550e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440000', 'manager');

-- Sample tasks
INSERT INTO public.tasks (id, project_id, assigned_to, title, description, status, due_date) VALUES
('550e8400-e29b-41d4-a716-446655440010', '550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440000', 'Setup Authentication System', 'Implement Supabase authentication with email/password and OAuth', 'in-progress', '2025-09-15'),
('550e8400-e29b-41d4-a716-446655440011', '550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440000', 'Design Project Dashboard', 'Create responsive dashboard with project overview', 'todo', '2025-09-20'),
('550e8400-e29b-41d4-a716-446655440012', '550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440000', 'Implement Real-time Chat', 'Build messaging system with real-time updates', 'todo', '2025-09-25'),
('550e8400-e29b-41d4-a716-446655440013', '550e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440000', 'Create Marketing Materials', 'Design and create promotional content', 'todo', '2025-10-01'),
('550e8400-e29b-41d4-a716-446655440014', '550e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440000', 'Launch Social Media Campaign', 'Coordinate social media posts and engagement', 'todo', '2025-10-15');

-- Sample messages
INSERT INTO public.messages (id, project_id, sender_id, content) VALUES
('550e8400-e29b-41d4-a716-446655440020', '550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440000', 'Welcome to the SynergySphere development project! Let''s build something amazing together.'),
('550e8400-e29b-41d4-a716-446655440021', '550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440000', 'I''ve just finished setting up the database schema. Authentication system is next on the list.'),
('550e8400-e29b-41d4-a716-446655440022', '550e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440000', 'Marketing team, let''s discuss the Q4 campaign strategy in our next meeting.');

-- Sample notifications
INSERT INTO public.notifications (id, user_id, type, message) VALUES
('550e8400-e29b-41d4-a716-446655440030', '550e8400-e29b-41d4-a716-446655440000', 'task_assigned', 'You have been assigned to "Setup Authentication System"'),
('550e8400-e29b-41d4-a716-446655440031', '550e8400-e29b-41d4-a716-446655440000', 'task_due_soon', 'Task "Setup Authentication System" is due in 3 days'),
('550e8400-e29b-41d4-a716-446655440032', '550e8400-e29b-41d4-a716-446655440000', 'new_message', 'New message in SynergySphere Development project');