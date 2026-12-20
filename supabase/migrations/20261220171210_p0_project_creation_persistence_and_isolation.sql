-- P0 project creation, persistence and row-level access boundaries.

alter table public.workspaces
  add column if not exists updated_at timestamptz not null default now();

alter table public.projects
  add column if not exists project_data jsonb not null default '{}'::jsonb,
  add column if not exists updated_at timestamptz not null default now();

create unique index if not exists workspaces_slug_unique_idx
  on public.workspaces (slug) where slug is not null;
create index if not exists projects_workspace_updated_idx
  on public.projects (workspace_id, updated_at desc);
create index if not exists project_members_user_project_idx
  on public.project_members (user_id, project_id);

create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists workspaces_set_updated_at on public.workspaces;
create trigger workspaces_set_updated_at before update on public.workspaces
for each row execute function public.set_updated_at();

drop trigger if exists projects_set_updated_at on public.projects;
create trigger projects_set_updated_at before update on public.projects
for each row execute function public.set_updated_at();

alter table public.profiles enable row level security;
alter table public.workspaces enable row level security;
alter table public.workspace_members enable row level security;
alter table public.projects enable row level security;
alter table public.project_members enable row level security;

drop policy if exists "Users can create own profile" on public.profiles;
drop policy if exists "Users can read own profile" on public.profiles;
drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can create own profile" on public.profiles
  for insert to authenticated with check (id = (select auth.uid()));
create policy "Users can read own profile" on public.profiles
  for select to authenticated using (id = (select auth.uid()));
create policy "Users can update own profile" on public.profiles
  for update to authenticated using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

drop policy if exists "Authenticated users can create workspaces" on public.workspaces;
drop policy if exists "Members can read workspaces" on public.workspaces;
drop policy if exists "Workspace owners can update workspaces" on public.workspaces;
create policy "Authenticated users can create workspaces" on public.workspaces
  for insert to authenticated with check (created_by = (select auth.uid()));
create policy "Members can read workspaces" on public.workspaces
  for select to authenticated using (
    exists (select 1 from public.workspace_members wm
      where wm.workspace_id = workspaces.id and wm.user_id = (select auth.uid()))
  );
create policy "Workspace owners can update workspaces" on public.workspaces
  for update to authenticated using (created_by = (select auth.uid()))
  with check (created_by = (select auth.uid()));

drop policy if exists "Users can join own workspace" on public.workspace_members;
drop policy if exists "Users can read their own workspace memberships" on public.workspace_members;
create policy "Users can read their own workspace memberships" on public.workspace_members
  for select to authenticated using (user_id = (select auth.uid()));
create policy "Workspace creators can add own membership" on public.workspace_members
  for insert to authenticated with check (
    user_id = (select auth.uid()) and exists (
      select 1 from public.workspaces w
      where w.id = workspace_members.workspace_id and w.created_by = (select auth.uid())
    )
  );

drop policy if exists "Workspace members can create projects" on public.projects;
drop policy if exists "Workspace members can read projects" on public.projects;
drop policy if exists "Workspace members can update projects" on public.projects;
create policy "Workspace members can create projects" on public.projects
  for insert to authenticated with check (
    created_by = (select auth.uid()) and exists (
      select 1 from public.workspace_members wm
      where wm.workspace_id = projects.workspace_id and wm.user_id = (select auth.uid())
    )
  );
create policy "Project members can read projects" on public.projects
  for select to authenticated using (
    exists (select 1 from public.project_members pm
      where pm.project_id = projects.id and pm.user_id = (select auth.uid()))
  );
create policy "Project members can update projects" on public.projects
  for update to authenticated using (
    exists (select 1 from public.project_members pm
      where pm.project_id = projects.id and pm.user_id = (select auth.uid()))
  ) with check (
    exists (select 1 from public.project_members pm
      where pm.project_id = projects.id and pm.user_id = (select auth.uid()))
  );

drop policy if exists "Workspace members can add project members" on public.project_members;
drop policy if exists "Workspace members can read project members" on public.project_members;
create policy "Project members can read membership" on public.project_members
  for select to authenticated using (
    user_id = (select auth.uid()) or exists (
      select 1 from public.projects p
      join public.workspace_members wm on wm.workspace_id = p.workspace_id
      where p.id = project_members.project_id and wm.user_id = (select auth.uid())
        and wm.role in ('owner', 'admin')
    )
  );
create policy "Project creators can add members" on public.project_members
  for insert to authenticated with check (
    (user_id = (select auth.uid()) and exists (
      select 1 from public.projects p
      join public.workspace_members wm on wm.workspace_id = p.workspace_id
      where p.id = project_members.project_id and wm.user_id = (select auth.uid())
    ))
    or exists (
      select 1 from public.projects p
      join public.workspace_members wm on wm.workspace_id = p.workspace_id
      where p.id = project_members.project_id and wm.user_id = (select auth.uid())
        and wm.role in ('owner', 'admin')
    )
  );

grant select, insert, update on public.projects to authenticated;
grant select, insert on public.project_members to authenticated;
grant select, insert, update on public.workspaces to authenticated;
grant select, insert on public.workspace_members to authenticated;
