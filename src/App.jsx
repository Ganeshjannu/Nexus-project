import React, { useState } from "react";
import {
  LayoutDashboard, CalendarRange, KanbanSquare, Users, ShieldCheck, Files,
  ChartNoAxesCombined, Settings, Search, Bell, Plus, ChevronDown, ChevronRight,
  MoreHorizontal, CalendarDays, CircleHelp, ArrowUpRight, Clock3, CheckCircle2,
  Circle, Activity
} from "lucide-react";

const tabs = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "plan", label: "Plan", icon: CalendarRange },
  { id: "work", label: "Work", icon: KanbanSquare },
  { id: "team", label: "Team", icon: Users },
  { id: "controls", label: "Controls", icon: ShieldCheck },
  { id: "docs", label: "Docs", icon: Files },
  { id: "reports", label: "Reports", icon: ChartNoAxesCombined },
  { id: "settings", label: "Settings", icon: Settings },
];

const project = {
  name: "E-commerce Platform", code: "PRJ-024", owner: "Olivia Rhye",
  status: "Active", health: "On track", progress: 64,
  start: "12 Feb 2026", end: "30 Sep 2026",
};
const milestones = [
  { name: "Requirements sign-off", date: "18 Mar 2026", audience: "Both", status: "Completed" },
  { name: "Design approval", date: "22 May 2026", audience: "External", status: "Completed" },
  { name: "Development complete", date: "14 Aug 2026", audience: "Internal", status: "In progress" },
  { name: "Production launch", date: "30 Sep 2026", audience: "Both", status: "Upcoming" },
];
const phases = [
  { name: "Discovery & planning", owner: "Olivia Rhye", dates: "12 Feb – 20 Mar", progress: 100, status: "Completed" },
  { name: "Product design", owner: "Phoenix Baker", dates: "21 Mar – 31 May", progress: 100, status: "Completed" },
  { name: "Development", owner: "Lana Steiner", dates: "1 Jun – 14 Aug", progress: 58, status: "In progress" },
  { name: "Testing & launch", owner: "Demi Wilkinson", dates: "15 Aug – 30 Sep", progress: 0, status: "Not started" },
];

function Badge({ children, tone = "gray" }) {
  return <span className={`badge ${tone}`}>{children}</span>;
}
function Progress({ value, color = "blue" }) {
  return <div className="progress"><span className={color} style={{ width: `${value}%` }} /></div>;
}
function Avatar({ initials, color = "lavender" }) {
  return <span className={`avatar ${color}`}>{initials}</span>;
}
function SectionTitle({ title, subtitle, action }) {
  return <div className="section-title"><div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>{action}</div>;
}

function Overview() {
  return <>
    <div className="welcome-row"><div><div className="eyebrow">PROJECT OVERVIEW</div><h1>Good morning, Olivia <span>✦</span></h1><p>Here’s what’s happening with your project today.</p></div><button className="button secondary"><CalendarDays size={16}/> Last 30 days <ChevronDown size={15}/></button></div>
    <div className="metric-grid">
      <div className="metric-card"><div className="metric-head">Overall progress <span className="metric-icon blue-bg"><Activity size={17}/></span></div><div className="metric-value">64% <span className="positive">+8.2%</span></div><Progress value={64}/><div className="metric-foot">Compared with last month</div></div>
      <div className="metric-card"><div className="metric-head">Schedule health <span className="metric-icon green-bg"><CheckCircle2 size={17}/></span></div><div className="metric-value">On track</div><div className="metric-foot"><span className="dot green-dot"/> Milestones are progressing as planned</div></div>
      <div className="metric-card"><div className="metric-head">Open work items <span className="metric-icon purple-bg"><KanbanSquare size={17}/></span></div><div className="metric-value">38 <span className="muted-value">/ 106</span></div><div className="metric-foot">12 completed this week</div></div>
      <div className="metric-card"><div className="metric-head">Team capacity <span className="metric-icon orange-bg"><Users size={17}/></span></div><div className="metric-value">82%</div><div className="metric-foot">4 members near capacity</div></div>
    </div>
    <div className="content-grid">
      <section className="panel phase-panel">
        <SectionTitle title="Phase progress" subtitle="Track progress across your project phases" action={<button className="text-button">View plan <ArrowUpRight size={14}/></button>}/>
        <div className="phase-list">{phases.map((p, i) => <div className="phase-row" key={p.name}><div className="phase-number">{String(i+1).padStart(2,"0")}</div><div className="phase-main"><div className="phase-name-row"><strong>{p.name}</strong><Badge tone={p.status === "Completed" ? "green" : p.status === "In progress" ? "blue" : "gray"}>{p.status}</Badge></div><div className="phase-meta">{p.dates} <span>·</span> {p.owner}</div><Progress value={p.progress}/></div><strong className="phase-percent">{p.progress}%</strong></div>)}</div>
      </section>
      <section className="panel milestone-panel">
        <SectionTitle title="Upcoming milestones" subtitle="Key project checkpoints" action={<button className="icon-button"><MoreHorizontal size={18}/></button>}/>
        <div className="milestone-list">{milestones.map(m => <div className="milestone-row" key={m.name}><div className={`milestone-marker ${m.status === "Completed" ? "done" : ""}`}>{m.status === "Completed" ? <CheckCircle2 size={15}/> : <Circle size={15}/>}</div><div className="milestone-main"><strong>{m.name}</strong><span>{m.date} · {m.audience}</span></div><Badge tone={m.status === "Completed" ? "green" : m.status === "In progress" ? "blue" : "gray"}>{m.status}</Badge></div>)}</div>
        <button className="bottom-link">View all milestones <ChevronRight size={15}/></button>
      </section>
    </div>
    <div className="content-grid lower-grid">
      <section className="panel"><SectionTitle title="Project details" action={<button className="text-button">Edit details</button>}/><p className="description">Build a scalable e-commerce platform that delivers a seamless shopping experience across web and mobile, with secure payments and streamlined order management.</p><div className="detail-grid"><div><span>Project owner</span><div className="person"><Avatar initials="OR"/> Olivia Rhye</div></div><div><span>Priority</span><div><Badge tone="orange">High priority</Badge></div></div><div><span>Start date</span><strong>12 Feb 2026</strong></div><div><span>Target date</span><strong>30 Sep 2026</strong></div></div></section>
      <section className="panel activity-panel"><SectionTitle title="Recent activity" action={<button className="text-button">See all</button>}/><div className="activity-item"><Avatar initials="LB" color="peach"/><div><strong>Lana Steiner</strong> updated <b>API integration</b><span>Today at 10:42 AM</span></div></div><div className="activity-item"><Avatar initials="PB" color="mint"/><div><strong>Phoenix Baker</strong> completed <b>Design approval</b><span>Yesterday at 4:18 PM</span></div></div><div className="activity-item"><Avatar initials="DW" color="blue-avatar"/><div><strong>Demi Wilkinson</strong> added a comment to <b>QA planning</b><span>Yesterday at 2:05 PM</span></div></div></section>
    </div>
  </>;
}


const initialScope = [
  { id: 1, name: "Customer account and authentication", type: "In scope", phase: "Product design" },
  { id: 2, name: "Product catalogue and search", type: "In scope", phase: "Development" },
  { id: 3, name: "Cart and checkout experience", type: "In scope", phase: "Development" },
  { id: 4, name: "Payment gateway integration", type: "In scope", phase: "Development" },
  { id: 5, name: "Native mobile applications", type: "Out of scope", phase: "Unassigned" },
];
const initialPlanPhases = [
  { id: 1, name: "Discovery & planning", start: "2026-02-12", end: "2026-03-20", owner: "Olivia Rhye", depends: "None" },
  { id: 2, name: "Product design", start: "2026-03-21", end: "2026-05-31", owner: "Phoenix Baker", depends: "Discovery & planning" },
  { id: 3, name: "Development", start: "2026-06-01", end: "2026-08-14", owner: "Lana Steiner", depends: "Product design" },
  { id: 4, name: "Testing & launch", start: "2026-08-15", end: "2026-09-30", owner: "Demi Wilkinson", depends: "Development" },
];
const initialDeliverables = [
  { id: 1, name: "Approved product requirements", phase: "Discovery & planning", due: "2026-03-18", status: "Accepted" },
  { id: 2, name: "High-fidelity UI designs", phase: "Product design", due: "2026-05-22", status: "Accepted" },
  { id: 3, name: "Working e-commerce application", phase: "Development", due: "2026-08-14", status: "In progress" },
  { id: 4, name: "Production-ready release", phase: "Testing & launch", due: "2026-09-30", status: "Not started" },
];
const initialPlanMilestones = [
  { id: 1, name: "Requirements sign-off", phase: "Discovery & planning", date: "2026-03-18", visibility: "Both", deliverable: "Approved product requirements" },
  { id: 2, name: "Design approval", phase: "Product design", date: "2026-05-22", visibility: "External", deliverable: "High-fidelity UI designs" },
  { id: 3, name: "Development complete", phase: "Development", date: "2026-08-14", visibility: "Internal", deliverable: "Working e-commerce application" },
  { id: 4, name: "Production launch", phase: "Testing & launch", date: "2026-09-30", visibility: "Both", deliverable: "Production-ready release" },
];

function PlanWorkspace() {
  const [section, setSection] = useState("Scope");
  const [scope, setScope] = useState(initialScope);
  const [phaseList, setPhaseList] = useState(initialPlanPhases);
  const [deliverables, setDeliverables] = useState(initialDeliverables);
  const [planMilestones, setPlanMilestones] = useState(initialPlanMilestones);
  const [newName, setNewName] = useState("");
  const [newPhase, setNewPhase] = useState("Unassigned");
  const [notice, setNotice] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [timelineMode, setTimelineMode] = useState("Phases");
  const sections = ["Scope", "Phases", "Deliverables", "Milestones", "Timeline", "Estimates", "Baseline"];
  const phaseNames = phaseList.map(p => p.name);
  const startAdd = () => { setNewName(""); setShowForm(true); setEditingId(null); setNotice(""); };
  const addItem = () => {
    if (!newName.trim()) { setNotice("Enter a name before saving."); return; }
    const id = Date.now();
    if (section === "Scope") setScope([...scope, {id, name:newName.trim(), type:"In scope", phase:newPhase}]);
    if (section === "Phases") setPhaseList([...phaseList, {id, name:newName.trim(), start:"2026-10-01", end:"2026-10-15", owner:"Unassigned", depends:"None"}]);
    if (section === "Deliverables") setDeliverables([...deliverables, {id, name:newName.trim(), phase:newPhase, due:"2026-10-15", status:"Not started"}]);
    if (section === "Milestones") setPlanMilestones([...planMilestones, {id, name:newName.trim(), phase:newPhase, date:"2026-10-15", visibility:"Internal", deliverable:"None"}]);
    setShowForm(false); setNotice("Item added to this plan.");
  };
  const removeItem = (kind, id) => {
    if (kind === "scope") setScope(scope.filter(x=>x.id!==id));
    if (kind === "phase") setPhaseList(phaseList.filter(x=>x.id!==id));
    if (kind === "deliverable") setDeliverables(deliverables.filter(x=>x.id!==id));
    if (kind === "milestone") setPlanMilestones(planMilestones.filter(x=>x.id!==id));
  };
  const updateScopePhase = (id, phase) => setScope(scope.map(x=>x.id===id?{...x,phase}:x));
  const updateDeliverablePhase = (id, phase) => setDeliverables(deliverables.map(x=>x.id===id?{...x,phase}:x));
  const updateMilestonePhase = (id, phase) => setPlanMilestones(planMilestones.map(x=>x.id===id?{...x,phase}:x));
  const actionLabel = section === "Phases" ? "Add phase" : section === "Deliverables" ? "Add deliverable" : section === "Milestones" ? "Add milestone" : "Add scope item";
  return <div className="plan-workspace">
    <div className="plan-heading"><div><div className="eyebrow">PROJECT PLANNING</div><h1>Project plan</h1><p>Define what the project will deliver and how the work is organized.</p></div><button className="button primary" onClick={startAdd}><Plus size={15}/>{actionLabel}</button></div>
    <div className="plan-summary">
      <div><span>Scope items</span><strong>{scope.length}</strong><small>{scope.filter(x=>x.type==="In scope").length} in scope</small></div>
      <div><span>Phases</span><strong>{phaseList.length}</strong><small>Optional & customizable</small></div>
      <div><span>Deliverables</span><strong>{deliverables.length}</strong><small>{deliverables.filter(x=>x.status==="Accepted").length} accepted</small></div>
      <div><span>Milestones</span><strong>{planMilestones.length}</strong><small>Project checkpoints</small></div>
    </div>
    <nav className="plan-nav">{sections.map(s=><button key={s} className={section===s?"active":""} onClick={()=>{setSection(s);setShowForm(false);setNotice("");}}>{s}</button>)}</nav>
    {notice && <div className="plan-notice"><CheckCircle2 size={15}/>{notice}</div>}
    {showForm && <div className="plan-add-form"><div><strong>{actionLabel}</strong><span>New information will be added to this project plan.</span></div><input autoFocus value={newName} onChange={e=>setNewName(e.target.value)} placeholder={section==="Phases"?"e.g. Research, rollout, or a custom phase":section==="Milestones"?"Milestone name":section==="Deliverables"?"Deliverable name":"Describe a scope item"}/>{["Scope","Deliverables","Milestones"].includes(section) && <select value={newPhase} onChange={e=>setNewPhase(e.target.value)}><option>Unassigned</option>{phaseNames.map(p=><option key={p}>{p}</option>)}</select>}<button className="button primary" onClick={addItem}>Save</button><button className="button secondary" onClick={()=>setShowForm(false)}>Cancel</button></div>}
    {section==="Scope" && <div className="panel plan-panel"><SectionTitle title="Project scope" subtitle="One authoritative view of what is included and excluded from this project." action={<Badge tone="blue">Project-level scope</Badge>}/><div className="scope-callout"><strong>Define the project boundary</strong><span>Capture outcomes and work that the project is responsible for. Allocate scope to phases when useful; allocation is not mandatory.</span></div><div className="plan-table-wrap"><table className="plan-table"><thead><tr><th>Scope item</th><th>Classification</th><th>Assigned phase</th><th></th></tr></thead><tbody>{scope.map(item=><tr key={item.id}><td><strong>{item.name}</strong></td><td><Badge tone={item.type==="In scope"?"green":"gray"}>{item.type}</Badge></td><td><select value={item.phase} onChange={e=>updateScopePhase(item.id,e.target.value)}><option>Unassigned</option>{phaseNames.map(p=><option key={p}>{p}</option>)}</select></td><td><button className="row-remove" onClick={()=>removeItem("scope",item.id)}>Remove</button></td></tr>)}</tbody></table></div><div className="plan-footnote">Scope can remain unallocated or be distributed across multiple phases. Phase changes do not rewrite the project scope.</div></div>}
    {section==="Phases" && <div className="panel plan-panel"><SectionTitle title="Project phases" subtitle="Create the delivery structure that fits this project. No fixed methodology is imposed." action={<Badge tone="gray">Optional structure</Badge>}/><div className="scope-callout"><strong>Phases describe how delivery is organized</strong><span>A phase may represent a period, workstream, release, or stage. Phases can overlap, run in parallel, or have no dependency.</span></div><div className="phase-cards">{phaseList.map((p,i)=><div className="phase-card" key={p.id}><div className="phase-card-index">{String(i+1).padStart(2,"0")}</div><div className="phase-card-content"><strong>{p.name}</strong><span>{p.start} – {p.end} · Owner: {p.owner}</span><div className="phase-dependency">Depends on: {p.depends}</div></div><Badge tone="blue">Phase</Badge><button className="row-remove" onClick={()=>removeItem("phase",p.id)}>Remove</button></div>)}</div><div className="plan-footnote">You can create zero, one, or many phases. Reordering, parallel scheduling, and dependencies are supported planning concepts; phases are not mandatory gates.</div></div>}
    {section==="Deliverables" && <div className="panel plan-panel"><SectionTitle title="Deliverables" subtitle="Tangible outputs or outcomes produced by the project or a phase."/><div className="plan-table-wrap"><table className="plan-table"><thead><tr><th>Deliverable</th><th>Phase</th><th>Target date</th><th>Status</th><th></th></tr></thead><tbody>{deliverables.map(d=><tr key={d.id}><td><strong>{d.name}</strong></td><td><select value={d.phase} onChange={e=>updateDeliverablePhase(d.id,e.target.value)}><option>Unassigned</option>{phaseNames.map(p=><option key={p}>{p}</option>)}</select></td><td>{d.due}</td><td><Badge tone={d.status==="Accepted"?"green":d.status==="In progress"?"blue":"gray"}>{d.status}</Badge></td><td><button className="row-remove" onClick={()=>removeItem("deliverable",d.id)}>Remove</button></td></tr>)}</tbody></table></div><div className="relationship-note"><strong>Relationship</strong><span>A deliverable belongs to the project and may optionally be associated with a phase. One phase can produce multiple deliverables.</span></div></div>}
    {section==="Milestones" && <div className="panel plan-panel"><SectionTitle title="Milestones" subtitle="Important checkpoints used to mark decisions, approvals, or significant events."/><div className="plan-table-wrap"><table className="plan-table"><thead><tr><th>Milestone</th><th>Related phase</th><th>Target date</th><th>Visibility</th><th>Related deliverable</th><th></th></tr></thead><tbody>{planMilestones.map(m=><tr key={m.id}><td><strong>{m.name}</strong></td><td><select value={m.phase} onChange={e=>updateMilestonePhase(m.id,e.target.value)}><option>Unassigned</option>{phaseNames.map(p=><option key={p}>{p}</option>)}</select></td><td>{m.date}</td><td><Badge tone={m.visibility==="External"?"orange":m.visibility==="Both"?"blue":"gray"}>{m.visibility}</Badge></td><td>{m.deliverable}</td><td><button className="row-remove" onClick={()=>removeItem("milestone",m.id)}>Remove</button></td></tr>)}</tbody></table></div><div className="relationship-note"><strong>Relationship</strong><span>Milestones can exist at project level or be linked to a phase and a deliverable. Internal/external visibility is independent of phase ownership.</span></div></div>}
    {section==="Timeline" && <div className="panel plan-panel"><SectionTitle title="Timeline & dependencies" subtitle="View the planned sequence and overlapping periods across phases." action={<div className="view-toggle"><button className={timelineMode==="Phases"?"chosen":""} onClick={()=>setTimelineMode("Phases")}>Phases</button><button className={timelineMode==="Milestones"?"chosen":""} onClick={()=>setTimelineMode("Milestones")}>Milestones</button></div>}/><div className="timeline-scale"><span>Project timeline</span><span>Feb – Sep 2026</span></div>{timelineMode==="Phases"?phaseList.map((p,i)=><div className="timeline-row" key={p.id}><div><strong>{p.name}</strong><span>{p.start} – {p.end}</span></div><div className="timeline-track"><span style={{left:`${i*13}%`,width:`${Math.max(18,38-i*3)}%`}}/></div></div>):planMilestones.map(m=><div className="timeline-row" key={m.id}><div><strong>{m.name}</strong><span>{m.date} · {m.phase}</span></div><div className="timeline-track milestone-track"><i/></div></div>)}<div className="plan-footnote">Dependencies are optional relationships, not automatic sequential rules. Overlapping phases and project-level milestones are valid.</div></div>}
    {section==="Estimates" && <div className="panel plan-panel"><SectionTitle title="Effort & budget estimates" subtitle="Estimate the resources and costs required to deliver the agreed scope."/><div className="estimate-grid"><div><span>Estimated effort</span><strong>— hours</strong><small>Not estimated yet</small></div><div><span>Estimated labor cost</span><strong>—</strong><small>Requires team cost rates</small></div><div><span>Other project costs</span><strong>—</strong><small>Not estimated yet</small></div><div><span>Total estimated budget</span><strong>—</strong><small>Calculated from estimates</small></div></div><div className="scope-callout"><strong>Estimate progressively</strong><span>Effort can be estimated at project, phase, deliverable, or work-item level as detail becomes available. Labor cost depends on assigned people, their cost rates, and planned effort.</span></div></div>}
    {section==="Baseline" && <div className="panel plan-panel"><SectionTitle title="Project baseline" subtitle="Capture an approved reference plan to compare against actual delivery."/><div className="baseline-empty"><div className="placeholder-icon"><CalendarRange size={23}/></div><h3>No baseline created</h3><p>A baseline snapshots the agreed scope, dates, milestones, and estimates. Create one after the plan has been reviewed and approved.</p><button className="button primary" onClick={()=>setNotice("Baseline creation will be enabled when scope, dates, and estimates are ready.")}>Create baseline</button></div></div>}
  </div>;
}

function PlaceholderTab({ tab }) {
  const descriptions = {
    plan: ["Plan and organize what this project needs to deliver.", "Manage scope, phases, deliverables, milestones, timeline, estimates and baselines."],
    work: ["Coordinate execution and keep work moving.", "Manage the backlog, board, work items, task timeline and sprints."],
    team: ["Manage the people and capacity behind this project.", "View project members, responsibilities, availability and resource allocation."],
    controls: ["Review and manage project change requests.", "Assess requested changes, understand their impact and record decisions."],
    docs: ["Keep project files and documentation in one place.", "Organize shared files, maintain versions and prepare project handover materials."],
    reports: ["Understand project performance at a glance.", "Review progress, schedule, budget, milestones and resource utilization."],
    settings: ["Configure this project to fit the way your team works.", "Manage project details, workflow configuration and planning defaults."],
  };
  const [title, subtitle] = descriptions[tab.id];
  return <div className="tab-placeholder"><div className="placeholder-icon"><tab.icon size={24}/></div><div className="eyebrow">{tab.label.toUpperCase()}</div><h1>{title}</h1><p>{subtitle}</p><div className="placeholder-note"><CircleHelp size={17}/><span>This is the workspace shell. Detailed {tab.label.toLowerCase()} screens will be built in the next implementation steps.</span></div></div>;
}

export default function App() {
  const [active, setActive] = useState("overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const current = tabs.find(t => t.id === active);
  return <div className="app-shell">
    <header className="topbar">
      <div className="brand"><div className="brand-mark">N</div><span>Nexus</span><span className="brand-divider">/</span><span className="brand-product">Workspace</span></div>
      <div className="topbar-right"><button className="search-trigger"><Search size={16}/><span>Search anything</span><kbd>⌘ K</kbd></button><button className="top-icon" aria-label="Notifications"><Bell size={18}/><i/></button><Avatar initials="OR"/></div>
    </header>
    <div className="app-body">
      <aside className="sidebar">
        <div className="workspace-switch"><div className="workspace-logo">AC</div><div><strong>Acme Corporation</strong><span>Workspace</span></div><ChevronDown size={15}/></div>
        <div className="side-label">WORKSPACE</div>
        <button className="side-link"><LayoutDashboard size={17}/> Home</button>
        <button className="side-link active"><KanbanSquare size={17}/> Work Management</button>
        <button className="side-link"><ChartNoAxesCombined size={17}/> Strategy</button>
        <button className="side-link"><Users size={17}/> Team & Time</button>
        <button className="side-link"><Files size={17}/> Collaboration</button>
        <div className="side-label side-label-spaced">ADMINISTRATION</div>
        <button className="side-link"><Settings size={17}/> Administration</button>
        <div className="sidebar-bottom"><button className="side-link"><CircleHelp size={17}/> Help & support</button><div className="user-mini"><Avatar initials="OR"/><div><strong>Olivia Rhye</strong><span>Project Manager</span></div><MoreHorizontal size={17}/></div></div>
      </aside>
      <main className="main-area">
        <div className="breadcrumb"><span>Work Management</span><ChevronRight size={14}/><span>Projects</span><ChevronRight size={14}/><strong>{project.name}</strong></div>
        <div className="project-heading">
          <div className="project-title-wrap"><div className="project-avatar">EC</div><div><div className="project-name-line"><h1>{project.name}</h1><button className="icon-button"><MoreHorizontal size={19}/></button></div><div className="project-subline"><span>{project.code}</span><span className="sep">·</span><span className="owner-line"><Avatar initials="OR"/> {project.owner}</span><span className="sep">·</span><Badge tone="green">{project.status}</Badge><Badge tone="blue"><span className="dot blue-dot"/> {project.health}</Badge></div></div></div>
          <div className="project-actions"><button className="button secondary"><Users size={16}/> Share</button><button className="button primary" onClick={() => setMenuOpen(!menuOpen)}><Plus size={16}/> Create new <ChevronDown size={14}/></button>{menuOpen && <div className="create-menu"><button onClick={()=>setActive("plan")}>New phase</button><button onClick={()=>setActive("work")}>New work item</button><button onClick={()=>setActive("controls")}>Change request</button></div>}</div>
        </div>
        <div className="project-meta-strip"><div className="meta-progress"><span>Project progress</span><Progress value={project.progress}/><strong>{project.progress}%</strong></div><div className="meta-item"><CalendarDays size={15}/><span>{project.start} – {project.end}</span></div><div className="meta-item"><Clock3 size={15}/><span>Updated 24 minutes ago</span></div></div>
        <nav className="project-tabs" aria-label="Project sections">{tabs.map(t => <button key={t.id} className={`project-tab ${active === t.id ? "selected" : ""}`} onClick={() => setActive(t.id)}><t.icon size={16}/>{t.label}</button>)}</nav>
        <div className="page-content">{active === "overview" ? <Overview/> : active === "plan" ? <PlanWorkspace/> : <PlaceholderTab tab={current}/>}</div>
      </main>
    </div>
  </div>;
}