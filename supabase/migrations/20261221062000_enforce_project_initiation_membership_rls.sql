-- Enforce real project/workspace membership on project initiation records.
create or replace function public.can_access_project(p_project_id uuid, p_write boolean default false)
returns boolean
language sql
stable
security invoker
set search_path = ''
as $$
  select exists (
    select 1
    from public.projects p
    where p.id = p_project_id
      and (
        p.created_by = (select auth.uid())
        or exists (
          select 1 from public.workspace_members wm
          where wm.workspace_id = p.workspace_id
            and wm.user_id = (select auth.uid())
            and (not p_write or wm.role in ('owner','admin','project_manager'))
        )
        or exists (
          select 1 from public.project_members pm
          where pm.project_id = p.id
            and pm.user_id = (select auth.uid())
            and (not p_write or pm.role in ('project_manager','editor'))
        )
      )
  );
$$;

revoke all on function public.can_access_project(uuid, boolean) from public, anon;
grant execute on function public.can_access_project(uuid, boolean) to authenticated;

drop policy if exists project_objectives_select_member on public.project_objectives;
drop policy if exists project_objectives_insert_member on public.project_objectives;
drop policy if exists project_objectives_update_member on public.project_objectives;
drop policy if exists project_objectives_delete_member on public.project_objectives;
drop policy if exists project_stakeholders_select_member on public.project_stakeholders;
drop policy if exists project_stakeholders_insert_member on public.project_stakeholders;
drop policy if exists project_stakeholders_update_member on public.project_stakeholders;
drop policy if exists project_stakeholders_delete_member on public.project_stakeholders;
drop policy if exists scope_items_select_member on public.scope_items;
drop policy if exists scope_items_insert_member on public.scope_items;
drop policy if exists scope_items_update_member on public.scope_items;
drop policy if exists scope_items_delete_member on public.scope_items;

create policy project_objectives_select_member on public.project_objectives
for select to authenticated using (public.can_access_project(project_id, false));
create policy project_objectives_insert_member on public.project_objectives
for insert to authenticated with check (public.can_access_project(project_id, true));
create policy project_objectives_update_member on public.project_objectives
for update to authenticated using (public.can_access_project(project_id, true))
with check (public.can_access_project(project_id, true));
create policy project_objectives_delete_member on public.project_objectives
for delete to authenticated using (public.can_access_project(project_id, true));

create policy project_stakeholders_select_member on public.project_stakeholders
for select to authenticated using (public.can_access_project(project_id, false));
create policy project_stakeholders_insert_member on public.project_stakeholders
for insert to authenticated with check (public.can_access_project(project_id, true));
create policy project_stakeholders_update_member on public.project_stakeholders
for update to authenticated using (public.can_access_project(project_id, true))
with check (public.can_access_project(project_id, true));
create policy project_stakeholders_delete_member on public.project_stakeholders
for delete to authenticated using (public.can_access_project(project_id, true));

create policy scope_items_select_member on public.scope_items
for select to authenticated using (public.can_access_project(project_id, false));
create policy scope_items_insert_member on public.scope_items
for insert to authenticated with check (public.can_access_project(project_id, true));
create policy scope_items_update_member on public.scope_items
for update to authenticated using (public.can_access_project(project_id, true))
with check (public.can_access_project(project_id, true));
create policy scope_items_delete_member on public.scope_items
for delete to authenticated using (public.can_access_project(project_id, true));
