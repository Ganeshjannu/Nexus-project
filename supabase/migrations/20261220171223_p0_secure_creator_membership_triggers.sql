-- Use private SECURITY DEFINER trigger functions only for atomic creator membership.
-- The functions verify auth.uid() and are not executable by client roles.

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create or replace function private.add_workspace_creator_as_owner()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  if new.created_by is distinct from auth.uid() then
    raise exception 'Workspace creator must match the authenticated user';
  end if;
  insert into public.workspace_members (workspace_id, user_id, role, workspace_owner_id)
  values (new.id, new.created_by, 'owner', new.created_by)
  on conflict (workspace_id, user_id) do nothing;
  return new;
end;
$$;

create or replace function private.add_project_creator_as_member()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  if new.created_by is distinct from auth.uid() then
    raise exception 'Project creator must match the authenticated user';
  end if;
  if not exists (
    select 1 from public.workspace_members wm
    where wm.workspace_id = new.workspace_id and wm.user_id = auth.uid()
  ) then
    raise exception 'Project creator must belong to the selected workspace';
  end if;
  insert into public.project_members (project_id, user_id, role, project_owner_id)
  values (new.id, new.created_by, 'project_manager', new.created_by)
  on conflict (project_id, user_id) do nothing;
  return new;
end;
$$;

revoke all on function private.add_workspace_creator_as_owner() from public, anon, authenticated;
revoke all on function private.add_project_creator_as_member() from public, anon, authenticated;
drop function if exists public.add_workspace_creator_as_owner();
drop function if exists public.add_project_creator_as_member();

drop trigger if exists workspaces_add_creator_membership on public.workspaces;
create trigger workspaces_add_creator_membership after insert on public.workspaces
for each row execute function private.add_workspace_creator_as_owner();

drop trigger if exists projects_add_creator_membership on public.projects;
create trigger projects_add_creator_membership after insert on public.projects
for each row execute function private.add_project_creator_as_member();
