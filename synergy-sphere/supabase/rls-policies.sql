-- Enable Row Level Security
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can view their own profile and members of their projects" ON public.users
FOR SELECT USING (
    auth.uid() = id OR
    EXISTS (
        SELECT 1 FROM public.project_members pm1
        JOIN public.project_members pm2 ON pm1.project_id = pm2.project_id
        WHERE pm1.user_id = auth.uid() AND pm2.user_id = users.id
    )
);

CREATE POLICY "Users can update their own profile" ON public.users
FOR UPDATE USING (auth.uid() = id);

-- Projects policies
CREATE POLICY "Users can view projects they own or are members of" ON public.projects
FOR SELECT USING (
    owner_id = auth.uid() OR
    EXISTS (
        SELECT 1 FROM public.project_members pm
        WHERE pm.project_id = id AND pm.user_id = auth.uid()
    )
);

CREATE POLICY "Users can create projects" ON public.projects
FOR INSERT WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "Project owners can update their projects" ON public.projects
FOR UPDATE USING (owner_id = auth.uid());

CREATE POLICY "Project owners can delete their projects" ON public.projects
FOR DELETE USING (owner_id = auth.uid());

-- Project members policies
CREATE POLICY "Users can view project members for projects they belong to" ON public.project_members
FOR SELECT USING (
    EXISTS (
        SELECT 1 FROM public.projects p
        WHERE p.id = project_id AND (
            p.owner_id = auth.uid() OR
            EXISTS (
                SELECT 1 FROM public.project_members pm
                WHERE pm.project_id = p.id AND pm.user_id = auth.uid()
            )
        )
    )
);

CREATE POLICY "Project owners and managers can invite members" ON public.project_members
FOR INSERT WITH CHECK (
    EXISTS (
        SELECT 1 FROM public.projects p
        WHERE p.id = project_id AND p.owner_id = auth.uid()
    ) OR
    EXISTS (
        SELECT 1 FROM public.project_members pm
        WHERE pm.project_id = project_id AND pm.user_id = auth.uid() AND pm.role = 'manager'
    )
);

CREATE POLICY "Project owners and managers can update member roles" ON public.project_members
FOR UPDATE USING (
    EXISTS (
        SELECT 1 FROM public.projects p
        WHERE p.id = project_id AND p.owner_id = auth.uid()
    ) OR
    EXISTS (
        SELECT 1 FROM public.project_members pm
        WHERE pm.project_id = project_id AND pm.user_id = auth.uid() AND pm.role = 'manager'
    )
);

CREATE POLICY "Project owners and managers can remove members" ON public.project_members
FOR DELETE USING (
    EXISTS (
        SELECT 1 FROM public.projects p
        WHERE p.id = project_id AND p.owner_id = auth.uid()
    ) OR
    EXISTS (
        SELECT 1 FROM public.project_members pm
        WHERE pm.project_id = project_id AND pm.user_id = auth.uid() AND pm.role = 'manager'
    ) OR
    user_id = auth.uid() -- Users can remove themselves
);

-- Tasks policies
CREATE POLICY "Users can view tasks for projects they belong to" ON public.tasks
FOR SELECT USING (
    EXISTS (
        SELECT 1 FROM public.projects p
        WHERE p.id = project_id AND (
            p.owner_id = auth.uid() OR
            EXISTS (
                SELECT 1 FROM public.project_members pm
                WHERE pm.project_id = p.id AND pm.user_id = auth.uid()
            )
        )
    )
);

CREATE POLICY "Project members can create tasks" ON public.tasks
FOR INSERT WITH CHECK (
    EXISTS (
        SELECT 1 FROM public.projects p
        WHERE p.id = project_id AND (
            p.owner_id = auth.uid() OR
            EXISTS (
                SELECT 1 FROM public.project_members pm
                WHERE pm.project_id = p.id AND pm.user_id = auth.uid()
            )
        )
    )
);

CREATE POLICY "Project members can update tasks" ON public.tasks
FOR UPDATE USING (
    EXISTS (
        SELECT 1 FROM public.projects p
        WHERE p.id = project_id AND (
            p.owner_id = auth.uid() OR
            EXISTS (
                SELECT 1 FROM public.project_members pm
                WHERE pm.project_id = p.id AND pm.user_id = auth.uid()
            )
        )
    )
);

CREATE POLICY "Project owners and managers can delete tasks" ON public.tasks
FOR DELETE USING (
    EXISTS (
        SELECT 1 FROM public.projects p
        WHERE p.id = project_id AND p.owner_id = auth.uid()
    ) OR
    EXISTS (
        SELECT 1 FROM public.project_members pm
        WHERE pm.project_id = project_id AND pm.user_id = auth.uid() AND pm.role = 'manager'
    )
);

-- Messages policies
CREATE POLICY "Users can view messages for projects they belong to" ON public.messages
FOR SELECT USING (
    EXISTS (
        SELECT 1 FROM public.projects p
        WHERE p.id = project_id AND (
            p.owner_id = auth.uid() OR
            EXISTS (
                SELECT 1 FROM public.project_members pm
                WHERE pm.project_id = p.id AND pm.user_id = auth.uid()
            )
        )
    )
);

CREATE POLICY "Project members can send messages" ON public.messages
FOR INSERT WITH CHECK (
    sender_id = auth.uid() AND
    EXISTS (
        SELECT 1 FROM public.projects p
        WHERE p.id = project_id AND (
            p.owner_id = auth.uid() OR
            EXISTS (
                SELECT 1 FROM public.project_members pm
                WHERE pm.project_id = p.id AND pm.user_id = auth.uid()
            )
        )
    )
);

CREATE POLICY "Users can delete their own messages" ON public.messages
FOR DELETE USING (sender_id = auth.uid());

-- Notifications policies
CREATE POLICY "Users can view their own notifications" ON public.notifications
FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Users can update their own notifications" ON public.notifications
FOR UPDATE USING (user_id = auth.uid());

CREATE POLICY "Users can delete their own notifications" ON public.notifications
FOR DELETE USING (user_id = auth.uid());