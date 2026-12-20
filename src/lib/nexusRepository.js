import { supabase } from "./supabase";

export const emptyProjectWorkspace = () => ({
  scope: [],
  phases: [],
  deliverables: [],
  milestones: [],
  work: [],
  team: [],
  changes: [],
  docs: [],
  sprints: [],
});

export function mapProjectRow(row) {
  const projectData = row.project_data && typeof row.project_data === "object"
    ? row.project_data
    : {};
  return {
    id: row.id,
    workspaceId: row.workspace_id,
    name: row.name,
    code: row.code,
    client: row.client || "",
    description: row.description || "",
    owner: row.owner_label || "",
    type: projectData.type || "Other",
    template: projectData.template || "Start from scratch",
    businessNeed: projectData.businessNeed || "",
    objectives: Array.isArray(projectData.objectives) ? projectData.objectives : [],
    outcomes: Array.isArray(projectData.outcomes) ? projectData.outcomes : [],
    stakeholders: Array.isArray(projectData.stakeholders) ? projectData.stakeholders : [],
    justification: projectData.justification || "",
    inScope: Array.isArray(projectData.inScope) ? projectData.inScope : [],
    outScope: Array.isArray(projectData.outScope) ? projectData.outScope : [],
    priority: row.priority || "Medium",
    status: row.status || "Not Started",
    health: projectData.health || "Not assessed",
    progress: Number(projectData.progress || 0),
    start: row.start_date || "Not set",
    end: row.end_date || "Not set",
    updated: row.updated_at ? new Date(row.updated_at).getTime() : Date.now(),
    project_data: projectData,
  };
}

export async function loadWorkspaceAndProjects(user) {
  if (!supabase) throw new Error("Supabase is not configured.");

  const { data: memberships, error: membershipError } = await supabase
    .from("workspace_members")
    .select("workspace_id, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: true })
    .limit(1);
  if (membershipError) throw membershipError;

  let workspaceId = memberships?.[0]?.workspace_id;
  if (!workspaceId) {
    const displayName = user.user_metadata?.full_name || user.email?.split("@")[0] || "My";
    const slug = `workspace-${user.id.slice(0, 8)}-${crypto.randomUUID().slice(0, 6)}`;
    const { data: createdWorkspace, error: createWorkspaceError } = await supabase
      .from("workspaces")
      .insert({
        name: `${displayName} Workspace`,
        slug,
        created_by: user.id,
      })
      .select("id, name, slug, created_by")
      .single();
    if (createWorkspaceError) throw createWorkspaceError;
    workspaceId = createdWorkspace.id;
  }

  const { data: workspace, error: workspaceError } = await supabase
    .from("workspaces")
    .select("id, name, slug, created_by")
    .eq("id", workspaceId)
    .single();
  if (workspaceError) throw workspaceError;

  const { data: rows, error: projectsError } = await supabase
    .from("projects")
    .select("id, workspace_id, code, name, client, description, status, owner_label, priority, start_date, end_date, project_data, created_at, updated_at")
    .eq("workspace_id", workspace.id)
    .order("updated_at", { ascending: false });
  if (projectsError) throw projectsError;

  return {
    workspace,
    projects: (rows || []).map(mapProjectRow),
  };
}

export async function createProjectRecord(user, workspace, formData) {
  if (!supabase) throw new Error("Supabase is not configured.");

  const scope = [
    ...(Array.isArray(formData.inScope) ? formData.inScope : []).map((name, index) => ({
      id: crypto.randomUUID(),
      name,
      type: "In scope",
      phase: "Unassigned",
    })),
    ...(Array.isArray(formData.outScope) ? formData.outScope : []).map((name, index) => ({
      id: crypto.randomUUID(),
      name,
      type: "Out of scope",
      phase: "Unassigned",
    })),
  ];

  const projectData = {
    type: formData.type || "Other",
    template: formData.template || "Start from scratch",
    businessNeed: formData.businessNeed || "",
    objectives: formData.objectives || [],
    outcomes: formData.outcomes || [],
    stakeholders: formData.stakeholders || [],
    justification: formData.justification || "",
    inScope: formData.inScope || [],
    outScope: formData.outScope || [],
    workspace: { ...emptyProjectWorkspace(), scope },
  };

  const { data, error } = await supabase
    .from("projects")
    .insert({
      workspace_id: workspace.id,
      code: `PRJ-${crypto.randomUUID().slice(0, 6).toUpperCase()}`,
      name: formData.name.trim(),
      client: formData.client || null,
      description: formData.description || null,
      status: "Not Started",
      owner_label: formData.owner || null,
      priority: formData.priority || "Medium",
      start_date: formData.start || null,
      end_date: formData.end || null,
      created_by: user.id,
      project_data: projectData,
    })
    .select("id, workspace_id, code, name, client, description, status, owner_label, priority, start_date, end_date, project_data, created_at, updated_at")
    .single();

  if (error) throw error;
  return mapProjectRow(data);
}

export async function saveProjectWorkspace(project, workspaceData) {
  if (!supabase) throw new Error("Supabase is not configured.");
  const projectData = {
    ...(project.project_data || {}),
    workspace: workspaceData,
  };
  const { data, error } = await supabase
    .from("projects")
    .update({ project_data: projectData })
    .eq("id", project.id)
    .select("id, workspace_id, code, name, client, description, status, owner_label, priority, start_date, end_date, project_data, created_at, updated_at")
    .single();
  if (error) throw error;
  return mapProjectRow(data);
}

export async function updateProjectRecord(project, updates) {
  if (!supabase) throw new Error("Supabase is not configured.");
  const columns = {};
  const projectData = { ...(project.project_data || {}) };

  if (Object.hasOwn(updates, "name")) columns.name = updates.name;
  if (Object.hasOwn(updates, "client")) columns.client = updates.client || null;
  if (Object.hasOwn(updates, "description")) columns.description = updates.description || null;
  if (Object.hasOwn(updates, "owner")) columns.owner_label = updates.owner || null;
  if (Object.hasOwn(updates, "priority")) columns.priority = updates.priority;
  if (Object.hasOwn(updates, "status")) columns.status = updates.status;
  if (Object.hasOwn(updates, "start")) columns.start_date = updates.start || null;
  if (Object.hasOwn(updates, "end")) columns.end_date = updates.end || null;

  for (const [key, value] of Object.entries(updates)) {
    if (!["name", "client", "description", "owner", "priority", "status", "start", "end"].includes(key)) {
      projectData[key] = value;
    }
  }
  columns.project_data = projectData;

  const { data, error } = await supabase
    .from("projects")
    .update(columns)
    .eq("id", project.id)
    .select("id, workspace_id, code, name, client, description, status, owner_label, priority, start_date, end_date, project_data, created_at, updated_at")
    .single();
  if (error) throw error;
  return mapProjectRow(data);
}
