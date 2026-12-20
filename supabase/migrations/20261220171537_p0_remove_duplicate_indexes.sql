-- Keep the unique indexes already owned by the existing unique constraints.
drop index if exists public.workspace_members_workspace_user_unique_idx;
drop index if exists public.projects_workspace_code_unique_idx;
drop index if exists public.project_members_project_user_unique_idx;
