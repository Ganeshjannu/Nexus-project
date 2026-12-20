-- Keep project objectives and expected outcomes in the normalized project_objectives table only.
create or replace function public.create_project_with_initial_data(
  p_workspace_id uuid,
  p_project jsonb,
  p_objectives jsonb default '[]'::jsonb,
  p_outcomes jsonb default '[]'::jsonb,
  p_stakeholders jsonb default '[]'::jsonb,
  p_scope_items jsonb default '[]'::jsonb
)
returns public.projects
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
  v_project public.projects%rowtype;
  v_next_code integer;
begin
  if v_user is null then raise exception 'Authentication required'; end if;
  if nullif(trim(coalesce(p_project->>'name','')), '') is null then raise exception 'Project name is required'; end if;
  if not exists (
    select 1 from public.workspace_members wm
    where wm.workspace_id = p_workspace_id and wm.user_id = v_user
      and wm.role in ('owner','admin','project_manager')
  ) then raise exception 'You do not have permission to create projects in this workspace'; end if;

  perform pg_advisory_xact_lock(hashtextextended(p_workspace_id::text, 0));
  select coalesce(max(substring(p.code from 5)::integer), 0) + 1
    into v_next_code
    from public.projects p
   where p.workspace_id = p_workspace_id and p.code ~ '^PRJ-[0-9]+$';

  insert into public.projects (
    workspace_id, code, name, client, description, status, owner_label,
    priority, start_date, end_date, project_data, created_by,
    project_type, business_need, justification, template_name, is_demo
  )
  values (
    p_workspace_id, 'PRJ-' || lpad(v_next_code::text, 3, '0'),
    trim(p_project->>'name'), nullif(trim(p_project->>'client'), ''),
    nullif(trim(p_project->>'description'), ''), 'Not Started',
    nullif(trim(p_project->>'owner'), ''),
    coalesce(nullif(trim(p_project->>'priority'), ''), 'Medium'),
    nullif(p_project->>'start_date', '')::date,
    nullif(p_project->>'end_date', '')::date,
    jsonb_build_object(
      'source_document_name', nullif(p_project->>'source_document_name', ''),
      'project_purpose', nullif(p_project->>'purpose', '')
    ),
    v_user, nullif(trim(p_project->>'project_type'), ''),
    nullif(trim(p_project->>'business_need'), ''),
    nullif(trim(p_project->>'justification'), ''),
    nullif(trim(p_project->>'template_name'), ''), false
  )
  returning * into v_project;

  insert into public.project_members (project_id, user_id, role, project_owner_id)
  values (v_project.id, v_user, 'project_manager', v_user);

  insert into public.project_objectives (project_id, kind, title, sort_order)
  select v_project.id, 'objective', trim(value), ordinality::integer
  from jsonb_array_elements_text(coalesce(p_objectives, '[]'::jsonb)) with ordinality
  where length(trim(value)) > 0;

  insert into public.project_objectives (project_id, kind, title, sort_order)
  select v_project.id, 'outcome', trim(value), ordinality::integer
  from jsonb_array_elements_text(coalesce(p_outcomes, '[]'::jsonb)) with ordinality
  where length(trim(value)) > 0;

  insert into public.project_stakeholders (project_id, name)
  select v_project.id, trim(value)
  from jsonb_array_elements_text(coalesce(p_stakeholders, '[]'::jsonb))
  where length(trim(value)) > 0;

  insert into public.scope_items (project_id, title, classification, sort_order)
  select v_project.id, trim(item.name),
    coalesce(nullif(trim(item.classification), ''), 'In scope'), item.ordinality::integer
  from jsonb_to_recordset(coalesce(p_scope_items, '[]'::jsonb))
    as item(name text, classification text, ordinality integer)
  where length(trim(coalesce(item.name,''))) > 0;

  return v_project;
end;
$$;
