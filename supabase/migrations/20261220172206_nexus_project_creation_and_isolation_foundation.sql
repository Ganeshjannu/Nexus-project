-- Nexus foundation: tenant-safe workspace provisioning and normalized project initiation records.
alter table public.projects
  add column if not exists project_type text,
  add column if not exists business_need text,
  add column if not exists justification text,
  add column if not exists template_name text,
  add column if not exists is_demo boolean not null default false,
  add column if not exists archived_at timestamptz;

create unique index if not exists projects_workspace_code_uidx on public.projects (workspace_id, code);
create unique index if not exists workspace_members_workspace_user_uidx on public.workspace_members (workspace_id, user_id);
create unique index if not exists project_members_project_user_uidx on public.project_members (project_id, user_id);

create table if not exists public.project_objectives (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  kind text not null default 'objective' check (kind in ('objective','outcome')),
  title text not null check (length(trim(title)) > 0),
  description text,
  success_measure text,
  status text not null default 'Not started',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.project_stakeholders (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  name text not null check (length(trim(name)) > 0),
  stakeholder_type text not null default 'Unspecified',
  organization text,
  role text,
  email text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.scope_items (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  title text not null check (length(trim(title)) > 0),
  description text,
  classification text not null default 'In scope' check (classification in ('In scope','Out of scope')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists project_objectives_project_order_idx on public.project_objectives(project_id, sort_order);
create index if not exists project_stakeholders_project_idx on public.project_stakeholders(project_id);
create index if not exists scope_items_project_order_idx on public.scope_items(project_id, sort_order);

alter table public.project_objectives enable row level security;
alter table public.project_stakeholders enable row level security;
alter table public.scope_items enable row level security;
grant select, insert, update, delete on public.project_objectives to authenticated;
grant select, insert, update, delete on public.project_stakeholders to authenticated;
grant select, insert, update, delete on public.scope_items to authenticated;

create policy project_objectives_select_member on public.project_objectives for select to authenticated using (exists (select 1 from public.projects p where p.id = project_id));
create policy project_objectives_insert_member on public.project_objectives for insert to authenticated with check (exists (select 1 from public.projects p where p.id = project_id));
create policy project_objectives_update_member on public.project_objectives for update to authenticated using (exists (select 1 from public.projects p where p.id = project_id)) with check (exists (select 1 from public.projects p where p.id = project_id));
create policy project_objectives_delete_member on public.project_objectives for delete to authenticated using (exists (select 1 from public.projects p where p.id = project_id));
create policy project_stakeholders_select_member on public.project_stakeholders for select to authenticated using (exists (select 1 from public.projects p where p.id = project_id));
create policy project_stakeholders_insert_member on public.project_stakeholders for insert to authenticated with check (exists (select 1 from public.projects p where p.id = project_id));
create policy project_stakeholders_update_member on public.project_stakeholders for update to authenticated using (exists (select 1 from public.projects p where p.id = project_id)) with check (exists (select 1 from public.projects p where p.id = project_id));
create policy project_stakeholders_delete_member on public.project_stakeholders for delete to authenticated using (exists (select 1 from public.projects p where p.id = project_id));
create policy scope_items_select_member on public.scope_items for select to authenticated using (exists (select 1 from public.projects p where p.id = project_id));
create policy scope_items_insert_member on public.scope_items for insert to authenticated with check (exists (select 1 from public.projects p where p.id = project_id));
create policy scope_items_update_member on public.scope_items for update to authenticated using (exists (select 1 from public.projects p where p.id = project_id)) with check (exists (select 1 from public.projects p where p.id = project_id));
create policy scope_items_delete_member on public.scope_items for delete to authenticated using (exists (select 1 from public.projects p where p.id = project_id));

create or replace function public.create_workspace_for_current_user(p_name text)
returns uuid language plpgsql security invoker set search_path = '' as $$
declare
  v_user uuid := auth.uid();
  v_workspace_id uuid;
  v_name text := coalesce(nullif(trim(p_name), ''), 'My Workspace');
begin
  if v_user is null then raise exception 'Authentication required'; end if;
  perform pg_advisory_xact_lock(hashtextextended(v_user::text, 0));
  select wm.workspace_id into v_workspace_id from public.workspace_members wm where wm.user_id = v_user order by wm.created_at limit 1;
  if v_workspace_id is not null then return v_workspace_id; end if;
  insert into public.workspaces (name, slug, created_by)
  values (v_name, lower(regexp_replace(v_name, '[^a-zA-Z0-9]+', '-', 'g')) || '-' || left(v_user::text, 8), v_user)
  returning id into v_workspace_id;
  insert into public.workspace_members (workspace_id, user_id, role, workspace_owner_id) values (v_workspace_id, v_user, 'owner', v_user);
  insert into public.profiles (id, display_name)
  values (v_user, nullif(split_part(coalesce(auth.jwt()->>'email',''), '@', 1), ''))
  on conflict (id) do nothing;
  return v_workspace_id;
end;
$$;

create or replace function public.create_project_with_initial_data(
  p_workspace_id uuid,
  p_project jsonb,
  p_objectives jsonb default '[]'::jsonb,
  p_outcomes jsonb default '[]'::jsonb,
  p_stakeholders jsonb default '[]'::jsonb,
  p_scope_items jsonb default '[]'::jsonb
)
returns public.projects language plpgsql security invoker set search_path = '' as $$
declare
  v_user uuid := auth.uid();
  v_project public.projects%rowtype;
  v_next_code integer;
begin
  if v_user is null then raise exception 'Authentication required'; end if;
  if nullif(trim(coalesce(p_project->>'name','')), '') is null then raise exception 'Project name is required'; end if;
  if not exists (select 1 from public.workspace_members wm where wm.workspace_id = p_workspace_id and wm.user_id = v_user and wm.role in ('owner','admin','project_manager')) then
    raise exception 'You do not have permission to create projects in this workspace';
  end if;
  perform pg_advisory_xact_lock(hashtextextended(p_workspace_id::text, 0));
  select coalesce(max(substring(p.code from 5)::integer), 0) + 1 into v_next_code
  from public.projects p where p.workspace_id = p_workspace_id and p.code ~ '^PRJ-[0-9]+$';
  insert into public.projects (workspace_id, code, name, client, description, status, owner_label, priority, start_date, end_date, project_data, created_by, project_type, business_need, justification, template_name, is_demo)
  values (
    p_workspace_id, 'PRJ-' || lpad(v_next_code::text, 3, '0'), trim(p_project->>'name'),
    nullif(trim(p_project->>'client'), ''), nullif(trim(p_project->>'description'), ''), 'Not Started',
    nullif(trim(p_project->>'owner'), ''), coalesce(nullif(trim(p_project->>'priority'), ''), 'Medium'),
    nullif(p_project->>'start_date', '')::date, nullif(p_project->>'end_date', '')::date,
    jsonb_build_object('expected_outcomes', coalesce(p_outcomes, '[]'::jsonb), 'source_document_name', nullif(p_project->>'source_document_name', ''), 'project_purpose', nullif(p_project->>'purpose', '')),
    v_user, nullif(trim(p_project->>'project_type'), ''), nullif(trim(p_project->>'business_need'), ''),
    nullif(trim(p_project->>'justification'), ''), nullif(trim(p_project->>'template_name'), ''), false
  ) returning * into v_project;
  insert into public.project_members (project_id, user_id, role, project_owner_id) values (v_project.id, v_user, 'project_manager', v_user);
  insert into public.project_objectives (project_id, kind, title, sort_order)
  select v_project.id, 'objective', trim(value), ordinality::integer from jsonb_array_elements_text(coalesce(p_objectives, '[]'::jsonb)) with ordinality where length(trim(value)) > 0;
  insert into public.project_objectives (project_id, kind, title, sort_order)
  select v_project.id, 'outcome', trim(value), ordinality::integer from jsonb_array_elements_text(coalesce(p_outcomes, '[]'::jsonb)) with ordinality where length(trim(value)) > 0;
  insert into public.project_stakeholders (project_id, name)
  select v_project.id, trim(value) from jsonb_array_elements_text(coalesce(p_stakeholders, '[]'::jsonb)) where length(trim(value)) > 0;
  insert into public.scope_items (project_id, title, classification, sort_order)
  select v_project.id, trim(item.name), coalesce(nullif(trim(item.classification), ''), 'In scope'), item.ordinality::integer
  from jsonb_to_recordset(coalesce(p_scope_items, '[]'::jsonb)) as item(name text, classification text, ordinality integer)
  where length(trim(coalesce(item.name,''))) > 0;
  return v_project;
end;
$$;

revoke all on function public.create_workspace_for_current_user(text) from public, anon;
grant execute on function public.create_workspace_for_current_user(text) to authenticated;
revoke all on function public.create_project_with_initial_data(uuid, jsonb, jsonb, jsonb, jsonb, jsonb) from public, anon;
grant execute on function public.create_project_with_initial_data(uuid, jsonb, jsonb, jsonb, jsonb, jsonb) to authenticated;
