-- Remove redundant indexes; the original workspace/project membership constraints already provide these unique indexes.
drop index if exists public.projects_workspace_code_uidx;
drop index if exists public.workspace_members_workspace_user_uidx;
drop index if exists public.project_members_project_user_uidx;
