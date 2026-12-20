create or replace function private.is_project_member(p_project_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select auth.uid() is not null and exists (
    select 1 from public.project_members pm
    where pm.project_id = p_project_id and pm.user_id = auth.uid()
  );
$$;

revoke all on function private.is_project_member(uuid) from public, anon;
grant execute on function private.is_project_member(uuid) to authenticated;

drop policy if exists "Project members can read projects" on public.projects;
drop policy if exists "Project members can update projects" on public.projects;
create policy "Project members can read projects" on public.projects
for select to authenticated
using ((select private.is_project_member(projects.id)));

create policy "Project members can update projects" on public.projects
for update to authenticated
using ((select private.is_project_member(projects.id)))
with check (
  (select private.is_project_member(projects.id))
  and exists (
    select 1 from public.workspace_members wm
    where wm.workspace_id = projects.workspace_id and wm.user_id = (select auth.uid())
  )
);

drop policy if exists "Project members can read membership" on public.project_members;
drop policy if exists "Project creators can add members" on public.project_members;
create policy "Users can read own project membership" on public.project_members
for select to authenticated using (user_id = (select auth.uid()));

drop policy if exists "Workspace creators can add own membership" on public.workspace_members;
revoke insert on public.workspace_members from authenticated;
revoke insert on public.project_members from authenticated;
