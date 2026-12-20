drop policy if exists "Project members can update projects" on public.projects;
create policy "Project members can update projects" on public.projects
for update to authenticated
using (
  exists (
    select 1 from public.project_members pm
    where pm.project_id = projects.id and pm.user_id = (select auth.uid())
  )
)
with check (
  exists (
    select 1 from public.project_members pm
    where pm.project_id = projects.id and pm.user_id = (select auth.uid())
  )
  and exists (
    select 1 from public.workspace_members wm
    where wm.workspace_id = projects.workspace_id and wm.user_id = (select auth.uid())
  )
);
