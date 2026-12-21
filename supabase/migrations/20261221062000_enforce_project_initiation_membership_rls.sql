-- Enforce real project/workspace membership on all project initiation child records.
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

-- Read access: project creator, project member, or workspace member.
-- Write access: creator, project manager/editor, or workspace owner/admin/project manager.
do $policies$
declare t text;
begin
  foreach t in array array['project_objectives','project_stakeholders','scope_items'] loop
    execute format(
      'create policy %I on public.%I for select to authenticated using (
        exists (select 1 from public.projects p where p.id = %I.project_id
          and (p.created_by = (select auth.uid())
            or exists (select 1 from public.workspace_members wm where wm.workspace_id=p.workspace_id and wm.user_id=(select auth.uid()))
            or exists (select 1 from public.project_members pm where pm.project_id=p.id and pm.user_id=(select auth.uid()))))',
      t || '_select_member', t, t
    );
    execute format(
      'create policy %I on public.%I for insert to authenticated with check (
        exists (select 1 from public.projects p where p.id = %I.project_id
          and (p.created_by = (select auth.uid())
            or exists (select 1 from public.workspace_members wm where wm.workspace_id=p.workspace_id and wm.user_id=(select auth.uid()) and wm.role in (''owner'',''admin'',''project_manager''))
            or exists (select 1 from public.project_members pm where pm.project_id=p.id and pm.user_id=(select auth.uid()) and pm.role in (''project_manager'',''editor''))))',
      t || '_insert_member', t, t
    );
    execute format(
      'create policy %I on public.%I for update to authenticated using (
        exists (select 1 from public.projects p where p.id = %I.project_id
          and (p.created_by = (select auth.uid())
            or exists (select 1 from public.workspace_members wm where wm.workspace_id=p.workspace_id and wm.user_id=(select auth.uid()) and wm.role in (''owner'',''admin'',''project_manager''))
            or exists (select 1 from public.project_members pm where pm.project_id=p.id and pm.user_id=(select auth.uid()) and pm.role in (''project_manager'',''editor''))))
        with check (
        exists (select 1 from public.projects p where p.id = %I.project_id
          and (p.created_by = (select auth.uid())
            or exists (select 1 from public.workspace_members wm where wm.workspace_id=p.workspace_id and wm.user_id=(select auth.uid()) and wm.role in (''owner'',''admin'',''project_manager''))
            or exists (select 1 from public.project_members pm where pm.project_id=p.id and pm.user_id=(select auth.uid()) and pm.role in (''project_manager'',''editor''))))',
      t || '_update_member', t, t, t
    );
    execute format(
      'create policy %I on public.%I for delete to authenticated using (
        exists (select 1 from public.projects p where p.id = %I.project_id
          and (p.created_by = (select auth.uid())
            or exists (select 1 from public.workspace_members wm where wm.workspace_id=p.workspace_id and wm.user_id=(select auth.uid()) and wm.role in (''owner'',''admin'',''project_manager''))
            or exists (select 1 from public.project_members pm where pm.project_id=p.id and pm.user_id=(select auth.uid()) and pm.role in (''project_manager'',''editor''))))',
      t || '_delete_member', t, t
    );
  end loop;
end
$policies$;
