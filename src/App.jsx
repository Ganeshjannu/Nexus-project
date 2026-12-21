import React, { useState } from "react";
import { supabase } from "./lib/supabase.js";
import {
  LayoutDashboard, CalendarRange, KanbanSquare, Users, ShieldCheck, Files,
  ChartNoAxesCombined, Settings, Search, Bell, Plus, ChevronDown, ChevronRight,
  MoreHorizontal, CalendarDays, CircleHelp, ArrowUpRight, Clock3, CheckCircle2,
  Circle, Activity, Home, FolderKanban, LayoutGrid, List, SlidersHorizontal, ArrowUpDown, CalendarClock, Target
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

const defaultProject = {
  name: "Customer Self-Service Portal", code: "PRJ-024", owner: "Sarah Johnson",
  client: "Acme Corporation", type: "Software Development",
  description: "A secure self-service portal that enables customers to manage profiles, submit service requests and track resolutions.",
  businessNeed: "Customers need a single digital channel to access services and follow the status of their requests.",
  objectives: ["Enable secure customer registration and authentication", "Reduce manual service requests", "Provide transparent request tracking"],
  outcomes: ["Improved customer experience", "Reduced support handling time", "Centralized service request visibility"],
  stakeholders: ["Customer Operations", "IT Delivery", "Compliance", "External customers"],
  priority: "High", status: "Active", health: "On track", progress: 64,
  start: "04 Jan 2027", end: "30 Jun 2027",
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

function Overview({ project, scope, phaseList, deliverables, planMilestones, workItems, onNavigate }) {
  const status = project.status || "Not Started";
  const isActive = ["Active", "In Progress"].includes(status);
  const isOnHold = status === "On Hold";
  const isCompleted = status === "Completed";
  const executableItems = workItems.filter(item => item.type !== "Epic");
  const totalTasks = executableItems.length;
  const completedTasks = executableItems.filter(item => item.status === "Done").length;
  const inProgressTasks = executableItems.filter(item => item.status === "In progress").length;
  const pendingTasks = executableItems.filter(item => item.status !== "Done" && item.status !== "In progress").length;
  const progress = totalTasks ? Math.round(completedTasks / totalTasks * 100) : 0;
  const planned = scope.length + phaseList.length + deliverables.length + planMilestones.length > 0;
  const dateLabel = value => value && value !== "Not set" ? value : "Not set";
  const statusTone = isCompleted ? "green" : isOnHold ? "orange" : isActive ? "blue" : "gray";
  const upcomingMilestones = planMilestones.filter(m => m.status !== "Completed");
  const completedMilestones = planMilestones.filter(m => m.status === "Completed");
  return <>
    <div className="welcome-row"><div><div className="eyebrow">PROJECT OVERVIEW</div><h1>{project.name}</h1><p>{project.description || "Project summary, planning context and delivery status."}</p></div><Badge tone={statusTone}>{status}</Badge></div>
    <section className="panel overview-summary-panel">
      <SectionTitle title="Project summary" subtitle="Core information captured during project creation."/>
      <div className="detail-grid">
        <div><span>Client</span><strong>{project.client || "Not specified"}</strong></div>
        <div><span>Project manager</span><strong>{project.owner || "Not assigned"}</strong></div>
        <div><span>Start date</span><strong>{dateLabel(project.start)}</strong></div>
        <div><span>Target end date</span><strong>{dateLabel(project.end)}</strong></div>
      </div>
      {project.businessNeed && <div className="overview-purpose"><span>Business need</span><p>{project.businessNeed}</p></div>}
      {project.objectives?.length > 0 && <div className="overview-purpose"><span>Objectives</span><ul>{project.objectives.map((item,i)=><li key={i}>{item}</li>)}</ul></div>}
      {project.outcomes?.length > 0 && <div className="overview-purpose"><span>Expected outcomes</span><ul>{project.outcomes.map((item,i)=><li key={i}>{item}</li>)}</ul></div>}
      {project.team?.length > 0 && <div className="overview-purpose"><span>Assigned team</span><p>{project.team.join(", ")}</p></div>}
    </section>
    {isOnHold && project.holdReason && <div className="overview-hold-note"><strong>Hold reason</strong><p>{project.holdReason}</p></div>}
    <div className="metric-grid overview-metrics">
      {totalTasks>0 && <div className="metric-card"><div className="metric-head">Execution progress</div><div className="metric-value">{progress}%</div><Progress value={progress}/><div className="metric-foot">Calculated from completed work items</div></div>}
      {totalTasks > 0 && <div className="metric-card"><div className="metric-head">Completed tasks</div><div className="metric-value">{completedTasks}</div><div className="metric-foot">Of {totalTasks} trackable work items</div></div>}
      {totalTasks > 0 && <div className="metric-card"><div className="metric-head">In progress</div><div className="metric-value">{inProgressTasks}</div><div className="metric-foot">Currently being worked on</div></div>}
      {totalTasks > 0 && <div className="metric-card"><div className="metric-head">Pending tasks</div><div className="metric-value">{pendingTasks}</div><div className="metric-foot">Not yet completed</div></div>}
    </div>
    <div className="content-grid overview-delivery-grid">
      <section className="panel"><SectionTitle title={isCompleted?"Final delivery snapshot":"Delivery snapshot"} subtitle="Calculated from the records currently saved in this project."/>
        <div className="overview-compact-list">
          <div><span>Phases</span><strong>{phaseList.length}</strong></div>
          <div><span>Deliverables accepted</span><strong>{deliverables.filter(x=>x.status==="Accepted").length} / {deliverables.length}</strong></div>
          <div><span>Milestones completed</span><strong>{completedMilestones.length} / {planMilestones.length}</strong></div>
          <div><span>Trackable work items</span><strong>{completedTasks} / {totalTasks}</strong></div>
        </div>
      </section>
      <section className="panel"><SectionTitle title={isCompleted?"Completed milestones":"Upcoming milestones"} subtitle="Milestone dates and status from Plan." action={<button className="text-button" onClick={()=>onNavigate("plan")}>View plan <ArrowUpRight size={14}/></button>}/>
        <div className="overview-compact-list">{(isCompleted?completedMilestones:upcomingMilestones).slice(0,5).length?(isCompleted?completedMilestones:upcomingMilestones).slice(0,5).map(m=><div key={m.id}><span>{m.name}</span><small>{m.date||"Date not set"}</small></div>):<p className="description">{isCompleted?"No completed milestones have been recorded.":"No upcoming milestones have been recorded."}</p>}</div>
      </section>
    </div>
    {!isActive && !isOnHold && !isCompleted && <section className="panel overview-next-step">
      <div className="placeholder-icon"><Target size={22}/></div><div><h2>{planned ? "Your project plan is taking shape" : "Ready to start planning?"}</h2><p>{planned ? "Planning details are visible below. Add more structure when you are ready; planning activity does not count as execution progress." : "This project has been created but execution has not started. Add scope, phases, deliverables or milestones when you are ready."}</p><button className="button primary" onClick={()=>onNavigate("plan")}>Open project plan <ArrowUpRight size={14}/></button></div>
    </section>}
    {isOnHold && <section className="panel overview-next-step"><div className="placeholder-icon"><Clock3 size={22}/></div><div><h2>Project is on hold</h2><p>Execution is paused. Review outstanding work and the recorded hold reason before resuming.</p><button className="button secondary" onClick={()=>onNavigate("work")}>Review outstanding work</button></div></section>}
    {(scope.length>0 || phaseList.length>0 || deliverables.length>0 || planMilestones.length>0) && <div className="content-grid">
      {scope.length>0 && <section className="panel"><SectionTitle title="Project scope" subtitle="Scope captured in Plan" action={<button className="text-button" onClick={()=>onNavigate("plan")}>View plan <ArrowUpRight size={14}/></button>}/><div className="overview-compact-list">{scope.slice(0,5).map(item=><div key={item.id}><span>{item.name}</span><Badge tone={item.type==="In scope"?"green":"gray"}>{item.type}</Badge></div>)}</div></section>}
      {phaseList.length>0 && <section className="panel"><SectionTitle title="Planned phases" subtitle="Planning structure, not execution progress" action={<button className="text-button" onClick={()=>onNavigate("plan")}>View plan <ArrowUpRight size={14}/></button>}/><div className="overview-compact-list">{phaseList.slice(0,5).map(phase=><div key={phase.id}><span>{phase.name}</span><small>{phase.start || "Dates not set"} – {phase.end || "Not set"}</small></div>)}</div></section>}
      {deliverables.length>0 && <section className="panel"><SectionTitle title="Deliverables" action={<button className="text-button" onClick={()=>onNavigate("plan")}>View plan <ArrowUpRight size={14}/></button>}/><div className="overview-compact-list">{deliverables.slice(0,5).map(item=><div key={item.id}><span>{item.name}</span><Badge tone={item.status==="Accepted"?"green":item.status==="In progress"?"blue":"gray"}>{item.status}</Badge></div>)}</div></section>}
      {planMilestones.length>0 && <section className="panel"><SectionTitle title="Milestones" subtitle="Planned checkpoints" action={<button className="text-button" onClick={()=>onNavigate("plan")}>View plan <ArrowUpRight size={14}/></button>}/><div className="overview-compact-list">{planMilestones.slice(0,5).map(item=><div key={item.id}><span>{item.name}</span><small>{item.date}</small></div>)}</div></section>}
    </div>}
    {totalTasks>0 && <section className="panel"><SectionTitle title={isCompleted ? "Final delivery summary" : "Execution summary"} subtitle="Based on actual work item records" action={<button className="text-button" onClick={()=>onNavigate("work")}>Open work <ArrowUpRight size={14}/></button>}/><div className="overview-compact-list"><div><span>Completed</span><strong>{completedTasks}</strong></div><div><span>In progress</span><strong>{inProgressTasks}</strong></div><div><span>Pending</span><strong>{pendingTasks}</strong></div></div></section>}
    {isCompleted && <section className="panel"><SectionTitle title="Project closure" subtitle="Closure information available in the project workspace."/><p className="description">This project is marked Completed. Review accepted deliverables, completed milestones and available handover documentation in Plan and Docs.</p><button className="button secondary" onClick={()=>onNavigate("docs")}>Review handover documents</button></section>}
    {isActive && totalTasks===0 && <section className="panel"><SectionTitle title="Execution data not available"/><p className="description">The project is marked active, but no trackable work items have been recorded. Add and update work items in Work to calculate execution progress.</p><button className="button primary" onClick={()=>onNavigate("work")}>Open work management</button></section>}
  </>;
}

const initialScope = [
  { id: 1, name: "Customer registration", type: "In scope", phase: "Discovery" },
  { id: 2, name: "Customer authentication", type: "In scope", phase: "Development" },
  { id: 3, name: "Service request submission", type: "In scope", phase: "Development" },
  { id: 4, name: "Service request tracking", type: "In scope", phase: "Testing" },
  { id: 5, name: "Customer profile management", type: "In scope", phase: "UX Design" },
  { id: 6, name: "Mobile application", type: "Out of scope", phase: "Unassigned" },
  { id: 7, name: "AI-powered support chatbot", type: "Out of scope", phase: "Unassigned" },
];
const initialPlanPhases = [
  { id: 1, name: "Discovery", start: "2027-01-04", end: "2027-01-31", owner: "Sarah Johnson", depends: "None" },
  { id: 2, name: "UX Design", start: "2027-02-01", end: "2027-02-28", owner: "Emily Davis", depends: "Discovery" },
  { id: 3, name: "Development", start: "2027-03-01", end: "2027-05-15", owner: "Michael Chen", depends: "UX Design" },
  { id: 4, name: "Testing", start: "2027-05-16", end: "2027-06-20", owner: "James Wilson", depends: "Development" },
  { id: 5, name: "Deployment", start: "2027-06-21", end: "2027-06-30", owner: "Sarah Johnson", depends: "Testing" },
];
const initialDeliverables = [
  { id: 1, name: "Requirements Specification", phase: "Discovery", due: "2027-01-31", status: "Accepted" },
  { id: 2, name: "Approved UX Prototype", phase: "UX Design", due: "2027-02-28", status: "Accepted" },
  { id: 3, name: "Customer Self-Service Portal", phase: "Development", due: "2027-05-15", status: "In progress" },
  { id: 4, name: "UAT Sign-off", phase: "Testing", due: "2027-06-20", status: "Not started" },
  { id: 5, name: "Production Release & Handover", phase: "Deployment", due: "2027-06-30", status: "Not started" },
];
const initialPlanMilestones = [
  { id: 1, name: "Requirements Approved", phase: "Discovery", phaseId: 1, date: "2027-01-31", visibility: "Internal", deliverable: "Requirements Specification", deliverableId: 1, status: "Completed" },
  { id: 2, name: "UX Design Sign-off", phase: "UX Design", phaseId: 2, date: "2027-02-28", visibility: "Both", deliverable: "Approved UX Prototype", deliverableId: 2, status: "Completed" },
  { id: 3, name: "Development Complete", phase: "Development", phaseId: 3, date: "2027-05-15", visibility: "Internal", deliverable: "Customer Self-Service Portal", deliverableId: 3, status: "In progress" },
  { id: 4, name: "Client UAT Approval", phase: "Testing", phaseId: 4, date: "2027-06-20", visibility: "External", deliverable: "UAT Sign-off", deliverableId: 4, status: "Not started" },
  { id: 5, name: "Production Launch", phase: "Deployment", phaseId: 5, date: "2027-06-30", visibility: "Both", deliverable: "Production Release & Handover", deliverableId: 5, status: "Not started" },
];

const initialTeamMembers = [
  {id:1,name:"Olivia Rhye",role:"Project Manager",allocation:70,weeklyCapacity:40,rate:65,currency:"USD"},
  {id:2,name:"Phoenix Baker",role:"UX/UI Designer",allocation:80,weeklyCapacity:40,rate:52,currency:"USD"},
  {id:3,name:"Lana Steiner",role:"Backend Engineer",allocation:100,weeklyCapacity:40,rate:58,currency:"USD"},
  {id:4,name:"Demi Wilkinson",role:"Frontend Engineer",allocation:90,weeklyCapacity:40,rate:55,currency:"USD"},
  {id:5,name:"Michael Chen",role:"Integration Engineer",allocation:75,weeklyCapacity:40,rate:62,currency:"USD"},
  {id:6,name:"James Wilson",role:"QA Lead",allocation:60,weeklyCapacity:40,rate:48,currency:"USD"},
  {id:7,name:"Sarah Johnson",role:"Business Owner",allocation:20,weeklyCapacity:40,rate:85,currency:"USD"},
];
const initialChangeRequests = [
  {id:"CR-024-001",title:"Add multi-factor authentication for customer accounts",requester:"Sarah Johnson",impact:"Scope",reason:"Security review recommends an additional authentication factor before production release.",status:"Approved",createdAt:"2027-03-18T09:00:00.000Z"},
  {id:"CR-024-002",title:"Add downloadable service request statements",requester:"Customer Operations",impact:"Scope",reason:"Operations requested downloadable service history for customer support and audit purposes.",status:"Under review",createdAt:"2027-04-08T10:30:00.000Z"},
  {id:"CR-024-003",title:"Move UAT start date by one week",requester:"James Wilson",impact:"Schedule",reason:"The integration test environment requires an additional validation cycle.",status:"Submitted",createdAt:"2027-04-12T13:15:00.000Z"},
];
const initialProjectDocs = [
  {id:"DOC-001",name:"Project Charter and Business Case",category:"Project documents",version:1,createdAt:"2027-01-05T09:00:00.000Z",summary:"Approved project purpose, sponsorship and expected outcomes."},
  {id:"DOC-002",name:"Statement of Work — Customer Portal",category:"Project documents",version:1,createdAt:"2027-01-07T09:00:00.000Z",summary:"Delivery scope, responsibilities, assumptions and acceptance approach."},
  {id:"DOC-003",name:"Business Requirements Specification",category:"Requirements",version:2,createdAt:"2027-01-28T09:00:00.000Z",summary:"Functional and non-functional requirements with acceptance criteria."},
  {id:"DOC-004",name:"Customer Journey and UX Prototype Notes",category:"Design",version:1,createdAt:"2027-02-25T09:00:00.000Z",summary:"Approved registration, profile and service request journeys."},
  {id:"DOC-005",name:"Solution Architecture Overview",category:"Technical Plan",version:1,createdAt:"2027-03-03T09:00:00.000Z",summary:"Application architecture, API boundaries, identity and integration patterns.",status:"Reviewed"},
  {id:"DOC-006",name:"API and Integration Decision Log",category:"Technical Plan",version:1,createdAt:"2027-03-12T09:00:00.000Z",summary:"Integration contracts, authentication approach and key technical decisions.",status:"Approved"},
  {id:"DOC-007",name:"Sprint Retrospective and Delivery Notes",category:"Knowledge Space",version:1,createdAt:"2027-04-14T09:00:00.000Z",summary:"Team learnings, follow-up actions and delivery decisions."},
  {id:"DOC-008",name:"System and Integration Test Strategy",category:"Delivery",version:1,createdAt:"2027-04-16T09:00:00.000Z",summary:"Test coverage, environments, entry and exit criteria for UAT."},
  {id:"DOC-009",name:"Release Readiness Checklist",category:"Delivery",version:1,createdAt:"2027-04-18T09:00:00.000Z",summary:"Operational readiness, security, support and deployment checks."},
  {id:"DOC-010",name:"Project Handover Outline",category:"Handover",version:1,generated:true,createdAt:"2027-04-19T09:00:00.000Z",summary:"Draft handover outline compiled from project records; review before formal acceptance."},
];

function PlanWorkspace({ scope, setScope, phaseList, setPhaseList, deliverables, setDeliverables, planMilestones, setPlanMilestones }) {
  const [section, setSection] = useState("Scope");
  const [newName, setNewName] = useState("");
  const [newPhase, setNewPhase] = useState("Unassigned");
  const [notice, setNotice] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [timelineMode, setTimelineMode] = useState("Phases");
  const sections = ["Scope", "Phases", "Deliverables", "Milestones", "Timeline", "Estimates", "Baseline"];
  const phaseNames = phaseList.map(p => p.name);
  const phaseIdForName = name => phaseList.find(p => p.name === name)?.id ?? "";
  const deliverableIdForName = name => deliverables.find(d => d.name === name)?.id ?? "";
  const startAdd = () => { setNewName(""); setShowForm(true); setEditingId(null); setNotice(""); };
  const addItem = () => {
    if (!newName.trim()) { setNotice("Enter a name before saving."); return; }
    const id = Date.now();
    if (section === "Scope") setScope([...scope, {id, name:newName.trim(), type:"In scope", phase:newPhase}]);
    if (section === "Phases") setPhaseList([...phaseList, {id, name:newName.trim(), start:"", end:"", owner:"Unassigned", depends:"None"}]);
    if (section === "Deliverables") setDeliverables([...deliverables, {id, name:newName.trim(), phase:newPhase, phaseId:phaseIdForName(newPhase), due:"", status:"Not started"}]);
    if (section === "Milestones") setPlanMilestones([...planMilestones, {id, name:newName.trim(), phase:newPhase, phaseId:phaseIdForName(newPhase), date:"", visibility:"Internal", deliverable:"None", deliverableId:""}]);
    setShowForm(false); setNotice("Item added to this plan.");
  };
  const removeItem = (kind, id) => {
    if (kind === "scope") setScope(scope.filter(x=>x.id!==id));
    if (kind === "phase") {
      const removed = phaseList.find(x=>x.id===id);
      setPhaseList(phaseList.filter(x=>x.id!==id));
      if (removed) {
        setScope(scope.map(x=>x.phase===removed.name?{...x,phase:"Unassigned"}:x));
        setDeliverables(deliverables.map(x=>String(x.phaseId)===String(id)||x.phase===removed.name?{...x,phaseId:"",phase:"Unassigned"}:x));
        setPlanMilestones(planMilestones.map(x=>String(x.phaseId)===String(id)||x.phase===removed.name?{...x,phaseId:"",phase:"Unassigned"}:x));
      }
    }
    if (kind === "deliverable") setDeliverables(deliverables.filter(x=>x.id!==id));
    if (kind === "milestone") setPlanMilestones(planMilestones.filter(x=>x.id!==id));
  };
  const updateScopePhase = (id, phase) => setScope(scope.map(x=>x.id===id?{...x,phase}:x));
  const updateDeliverablePhase = (id, phaseId) => setDeliverables(deliverables.map(x=>x.id===id?{...x,phaseId,phase:phaseList.find(p=>String(p.id)===String(phaseId))?.name || "Unassigned"}:x));
  const updateMilestonePhase = (id, phaseId) => setPlanMilestones(planMilestones.map(x=>x.id===id?{...x,phaseId,phase:phaseList.find(p=>String(p.id)===String(phaseId))?.name || "Unassigned"}:x));
  const updateMilestoneDeliverable = (id, deliverableId) => setPlanMilestones(planMilestones.map(x=>x.id===id?{...x,deliverableId,deliverable:deliverables.find(d=>String(d.id)===String(deliverableId))?.name || "None"}:x));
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
    {section==="Phases" && <div className="panel plan-panel"><SectionTitle title="Project phases" subtitle="Create the delivery structure that fits this project. No fixed methodology is imposed." action={<Badge tone="gray">Optional structure</Badge>}/><div className="scope-callout"><strong>Phases describe how delivery is organized</strong><span>A phase may represent a period, workstream, release, or stage. Phases can overlap, run in parallel, or have no dependency.</span></div><div className="phase-cards">{phaseList.map((p,i)=><div className="phase-card" key={p.id}><div className="phase-card-index">{String(i+1).padStart(2,"0")}</div><div className="phase-card-content"><strong>{p.name}</strong><div className="phase-date-fields"><label>Start date<input type="date" value={p.start||""} onChange={e=>{const value=e.target.value;setPhaseList(phaseList.map(x=>x.id===p.id?{...x,start:value,end:x.end&&value&&x.end<value?"":x.end}:x));}}/></label><label>End date<input type="date" min={p.start||undefined} value={p.end||""} onChange={e=>setPhaseList(phaseList.map(x=>x.id===p.id?{...x,end:e.target.value}:x))}/></label></div><span>Owner: {p.owner||"Unassigned"}</span><div className="phase-dependency">Depends on: {p.depends||"None"}</div></div><Badge tone="blue">Phase</Badge><button className="row-remove" onClick={()=>removeItem("phase",p.id)}>Remove</button></div>)}</div><div className="plan-footnote">You can create zero, one, or many phases. Reordering, parallel scheduling, and dependencies are supported planning concepts; phases are not mandatory gates.</div></div>}
    {section==="Deliverables" && <div className="panel plan-panel"><SectionTitle title="Deliverables" subtitle="Tangible outputs or outcomes produced by the project or a phase."/><div className="plan-table-wrap"><table className="plan-table"><thead><tr><th>Deliverable</th><th>Phase</th><th>Target date</th><th>Status</th><th></th></tr></thead><tbody>{deliverables.map(d=><tr key={d.id}><td><strong>{d.name}</strong></td><td><select value={String(d.phaseId ?? phaseIdForName(d.phase))} onChange={e=>updateDeliverablePhase(d.id,e.target.value)}><option value="">Unassigned</option>{phaseList.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></td><td>{d.due}</td><td><Badge tone={d.status==="Accepted"?"green":d.status==="In progress"?"blue":"gray"}>{d.status}</Badge></td><td><button className="row-remove" onClick={()=>removeItem("deliverable",d.id)}>Remove</button></td></tr>)}</tbody></table></div><div className="relationship-note"><strong>Relationship</strong><span>A deliverable belongs to the project and may optionally be associated with a phase. One phase can produce multiple deliverables.</span></div></div>}
    {section==="Milestones" && <div className="panel plan-panel"><SectionTitle title="Milestones" subtitle="Important checkpoints used to mark decisions, approvals, or significant events."/><div className="plan-table-wrap"><table className="plan-table"><thead><tr><th>Milestone</th><th>Related phase</th><th>Target date</th><th>Visibility</th><th>Related deliverable</th><th></th></tr></thead><tbody>{planMilestones.map(m=><tr key={m.id}><td><strong>{m.name}</strong></td><td><select value={String(m.phaseId ?? phaseIdForName(m.phase))} onChange={e=>updateMilestonePhase(m.id,e.target.value)}><option value="">Unassigned</option>{phaseList.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></td><td>{m.date || "Not set"}</td><td><Badge tone={m.visibility==="External"?"orange":m.visibility==="Both"?"blue":"gray"}>{m.visibility}</Badge></td><td><select value={String(m.deliverableId ?? deliverableIdForName(m.deliverable))} onChange={e=>updateMilestoneDeliverable(m.id,e.target.value)}><option value="">None</option>{deliverables.map(d=><option key={d.id} value={d.id}>{d.name}</option>)}</select></td><td><button className="row-remove" onClick={()=>removeItem("milestone",m.id)}>Remove</button></td></tr>)}</tbody></table></div><div className="relationship-note"><strong>Relationship</strong><span>Milestones can exist at project level or be linked to a phase and a deliverable. Internal/external visibility is independent of phase ownership.</span></div></div>}
    {section==="Timeline" && <div className="panel plan-panel"><SectionTitle title="Timeline & dependencies" subtitle="View the planned sequence and overlapping periods across phases." action={<div className="view-toggle"><button className={timelineMode==="Phases"?"chosen":""} onClick={()=>setTimelineMode("Phases")}>Phases</button><button className={timelineMode==="Milestones"?"chosen":""} onClick={()=>setTimelineMode("Milestones")}>Milestones</button></div>}/><div className="timeline-scale"><span>Project timeline</span><span>{timelineMode==="Phases"?"Phase dates":"Milestone dates"}</span></div>{timelineMode==="Phases"?phaseList.map(p=><div className="timeline-row" key={p.id}><div><strong>{p.name}</strong><span>{p.start||"Start not set"} – {p.end||"End not set"}</span></div><div className="timeline-track">{p.start&&p.end?<span className="timeline-date-range">{p.start} → {p.end}</span>:<span className="timeline-unscheduled">Dates not set</span>}</div></div>):planMilestones.map(m=><div className="timeline-row" key={m.id}><div><strong>{m.name}</strong><span>{m.date||"Date not set"} · {m.phase||"Project level"}</span></div><div className="timeline-track milestone-track">{m.date?<i title={m.date}/>:<span className="timeline-unscheduled">Date not set</span>}</div></div>)}<div className="plan-footnote">Only dates entered by the project team are shown. Phases can overlap or remain unscheduled; project-level milestones do not require a phase.</div></div>}
    {section==="Estimates" && <div className="panel plan-panel"><SectionTitle title="Effort & budget estimates" subtitle="Estimate the resources and costs required to deliver the agreed scope."/><div className="estimate-grid"><div><span>Estimated effort</span><strong>— hours</strong><small>Not estimated yet</small></div><div><span>Estimated labor cost</span><strong>—</strong><small>Requires team cost rates</small></div><div><span>Other project costs</span><strong>—</strong><small>Not estimated yet</small></div><div><span>Total estimated budget</span><strong>—</strong><small>Calculated from estimates</small></div></div><div className="scope-callout"><strong>Estimate progressively</strong><span>Effort can be estimated at project, phase, deliverable, or work-item level as detail becomes available. Labor cost depends on assigned people, their cost rates, and planned effort.</span></div></div>}
    {section==="Baseline" && <div className="panel plan-panel"><SectionTitle title="Project baseline" subtitle="Capture an approved reference plan to compare against actual delivery."/><div className="baseline-empty"><div className="placeholder-icon"><CalendarRange size={23}/></div><h3>No baseline created</h3><p>A baseline snapshots the agreed scope, dates, milestones, and estimates. Create one after the plan has been reviewed and approved.</p><button className="button primary" onClick={()=>setNotice("Baseline creation will be enabled when scope, dates, and estimates are ready.")}>Create baseline</button></div></div>}
  </div>;
}


const initialWorkItems = [
  {id:"NEX-101",title:"Customer account and access experience",type:"Epic",status:"In progress",priority:"High",assignee:"Olivia Rhye",sprint:"Sprint 2",points:21,parent:"—",blocked:false,phaseId:3,phase:"Development",deliverableId:3,deliverable:"Customer Self-Service Portal"},
  {id:"NEX-102",title:"Create registration and sign-in journeys",type:"Story",status:"Done",priority:"High",assignee:"Phoenix Baker",sprint:"Sprint 1",points:5,parent:"NEX-101",blocked:false,phaseId:2,phase:"UX Design",deliverableId:2,deliverable:"Approved UX Prototype",plannedStart:"2027-02-03",plannedEnd:"2027-02-14",actualStart:"2027-02-03",actualEnd:"2027-02-13",dependsOn:[]},
  {id:"NEX-103",title:"Implement secure customer authentication",type:"Task",status:"Done",priority:"High",assignee:"Lana Steiner",sprint:"Sprint 1",points:5,parent:"NEX-101",blocked:false,phaseId:3,phase:"Development",deliverableId:3,deliverable:"Customer Self-Service Portal",plannedStart:"2027-03-01",plannedEnd:"2027-03-12",actualStart:"2027-03-01",actualEnd:"2027-03-11",dependsOn:["NEX-102"]},
  {id:"NEX-104",title:"Build email verification and password recovery",type:"Story",status:"Done",priority:"Medium",assignee:"Demi Wilkinson",sprint:"Sprint 1",points:5,parent:"NEX-101",blocked:false,phaseId:3,phase:"Development",deliverableId:3,deliverable:"Customer Self-Service Portal",plannedStart:"2027-03-13",plannedEnd:"2027-03-24",actualStart:"2027-03-13",actualEnd:"2027-03-23",dependsOn:["NEX-103"]},
  {id:"NEX-105",title:"Develop service request submission API",type:"Story",status:"In progress",priority:"High",assignee:"Lana Steiner",sprint:"Sprint 2",points:8,parent:"—",blocked:false,phaseId:3,phase:"Development",deliverableId:3,deliverable:"Customer Self-Service Portal",plannedStart:"2027-03-25",plannedEnd:"2027-04-18",actualStart:"2027-03-25",actualEnd:"",dependsOn:["NEX-103"]},
  {id:"NEX-106",title:"Build customer profile management screens",type:"Task",status:"Done",priority:"Medium",assignee:"Phoenix Baker",sprint:"Sprint 1",points:3,parent:"NEX-101",blocked:false,phaseId:3,phase:"Development",deliverableId:3,deliverable:"Customer Self-Service Portal",plannedStart:"2027-03-10",plannedEnd:"2027-03-21",actualStart:"2027-03-10",actualEnd:"2027-03-20",dependsOn:["NEX-102"]},
  {id:"NEX-107",title:"Implement service request status tracking",type:"Story",status:"Done",priority:"High",assignee:"Demi Wilkinson",sprint:"Sprint 2",points:5,parent:"—",blocked:false,phaseId:3,phase:"Development",deliverableId:3,deliverable:"Customer Self-Service Portal",plannedStart:"2027-04-01",plannedEnd:"2027-04-16",actualStart:"2027-04-01",actualEnd:"2027-04-15",dependsOn:["NEX-105"]},
  {id:"NEX-108",title:"Create notification preferences and email alerts",type:"Task",status:"Done",priority:"Medium",assignee:"Lana Steiner",sprint:"Sprint 2",points:3,parent:"NEX-101",blocked:false,phaseId:3,phase:"Development",deliverableId:3,deliverable:"Customer Self-Service Portal",plannedStart:"2027-04-04",plannedEnd:"2027-04-17",actualStart:"2027-04-04",actualEnd:"2027-04-16",dependsOn:["NEX-105"]},
  {id:"NEX-109",title:"Complete accessibility and responsive UI fixes",type:"Task",status:"Done",priority:"Medium",assignee:"Phoenix Baker",sprint:"Sprint 2",points:3,parent:"NEX-101",blocked:false,phaseId:3,phase:"Development",deliverableId:3,deliverable:"Customer Self-Service Portal",plannedStart:"2027-04-10",plannedEnd:"2027-04-22",actualStart:"2027-04-10",actualEnd:"2027-04-21",dependsOn:["NEX-106"]},
  {id:"NEX-110",title:"Integrate customer profile and request services",type:"Task",status:"In progress",priority:"High",assignee:"Michael Chen",sprint:"Sprint 3",points:5,parent:"NEX-101",blocked:false,phaseId:3,phase:"Development",deliverableId:3,deliverable:"Customer Self-Service Portal",plannedStart:"2027-04-18",plannedEnd:"2027-05-05",actualStart:"2027-04-18",actualEnd:"",dependsOn:["NEX-105","NEX-107"]},
  {id:"NEX-111",title:"Prepare UAT scenarios and test data",type:"Task",status:"To do",priority:"High",assignee:"James Wilson",sprint:"Sprint 3",points:3,parent:"—",blocked:false,phaseId:4,phase:"Testing",deliverableId:4,deliverable:"UAT Sign-off",plannedStart:"2027-05-16",plannedEnd:"2027-05-23",actualStart:"",actualEnd:"",dependsOn:["NEX-110"]},
  {id:"NEX-112",title:"Resolve API performance issue in request history",type:"Task",status:"To do",priority:"High",assignee:"Lana Steiner",sprint:"Sprint 3",points:2,parent:"NEX-101",blocked:true,blockerReason:"Response time exceeds the agreed threshold for accounts with large request histories.",blockerOwner:"Lana Steiner",phaseId:3,phase:"Development",deliverableId:3,deliverable:"Customer Self-Service Portal",plannedStart:"2027-04-25",plannedEnd:"2027-05-08",actualStart:"",actualEnd:"",dependsOn:["NEX-110"]},
];
const initialSprints = [
  {id:1,name:"Sprint 1",goal:"Deliver customer access foundation",start:"2027-02-01",end:"2027-02-14",status:"Completed",capacity:21},
  {id:2,name:"Sprint 2",goal:"Build core profile and service request capabilities",start:"2027-03-15",end:"2027-03-28",status:"Active",capacity:24},
  {id:3,name:"Sprint 3",goal:"Complete service integration and prepare UAT",start:"2027-04-19",end:"2027-05-02",status:"Planned",capacity:18}
];
function WorkWorkspace({ projectCode, items, setItems, phaseList = [], deliverables = [], planMilestones = [], docs = [], setDocs = () => {}, workflowByType = {}, people = [] }) {
  const [view,setView]=useState("Backlog");
  const statusesFor=kind=>workflowByType[kind]?.length?workflowByType[kind]:["To do","In progress","Done"];
  const [sprints,setSprints]=useState(()=>{try{const saved=localStorage.getItem(`nexus.project.${projectCode}.sprints`);const parsed=saved?JSON.parse(saved):[];return projectCode==="PRJ-024"&&parsed.length===0?initialSprints:parsed;}catch{return projectCode==="PRJ-024"?initialSprints:[];}});
  React.useEffect(()=>{try{const saved=localStorage.getItem(`nexus.project.${projectCode}.sprints`);const parsed=saved?JSON.parse(saved):[];setSprints(projectCode==="PRJ-024"&&parsed.length===0?initialSprints:parsed);}catch{setSprints(projectCode==="PRJ-024"?initialSprints:[]);}},[projectCode]);
  React.useEffect(()=>{try{localStorage.setItem(`nexus.project.${projectCode}.sprints`,JSON.stringify(sprints));}catch(error){console.error("Unable to save sprints",error);}},[projectCode,sprints]);
  const [selectedSprint,setSelectedSprint]=useState(null);
  const [filter,setFilter]=useState("All");
  const [phaseFilter,setPhaseFilter]=useState("All");
  const [query,setQuery]=useState("");
  const [showForm,setShowForm]=useState(false);
  const [title,setTitle]=useState("");
  const [type,setType]=useState("Task");
  const [priority,setPriority]=useState("Medium");
  const [assignee,setAssignee]=useState("Unassigned");
  const [sprint,setSprint]=useState("Backlog");
  const [points,setPoints]=useState("3");
  const [plannedStart,setPlannedStart]=useState("");
  const [plannedEnd,setPlannedEnd]=useState("");
  const [phaseId,setPhaseId]=useState("");
  const [deliverableId,setDeliverableId]=useState("");
  const [notice,setNotice]=useState("");
  const [sprintName,setSprintName]=useState("");
  const [sprintGoal,setSprintGoal]=useState("");
  const [sprintStart,setSprintStart]=useState("");
  const [sprintEnd,setSprintEnd]=useState("");
  const [sprintCapacity,setSprintCapacity]=useState("");
  const [showSprintForm,setShowSprintForm]=useState(false);
  const [detailId,setDetailId]=useState(null);
  const activeSprint=sprints.find(s=>s.id===selectedSprint);
  const dependencyIssues=items.flatMap(item=>(Array.isArray(item.dependsOn)?item.dependsOn:[]).map(depId=>{
    const predecessor=items.find(record=>record.id===depId);
    if(!predecessor)return null;
    const predecessorEnd=predecessor.actualEnd||predecessor.plannedEnd||"";
    const successorStart=item.actualStart||item.plannedStart||"";
    const isLate=predecessor.actualEnd&&predecessor.plannedEnd&&predecessor.actualEnd>predecessor.plannedEnd&&item.status!=="Done";
    const overlap=predecessorEnd&&successorStart&&successorStart<predecessorEnd&&predecessor.status!=="Done";
    return (isLate||overlap)?{item,predecessor,isLate,overlap}:null;
  }).filter(Boolean));
  const milestoneImpacts=items.flatMap(item=>{
    if(!item.plannedEnd)return [];
    const linked=planMilestones.filter(m=>(item.deliverableId&&m.deliverableId&&String(item.deliverableId)===String(m.deliverableId))||(item.phaseId&&m.phaseId&&String(item.phaseId)===String(m.phaseId)));
    return linked.filter(m=>m.date&&item.plannedEnd>m.date&&m.status!=="Completed").map(m=>({item,milestone:m}));
  });
  const filtered=items.filter(i=>(filter==="All"||i.status===filter)&&(phaseFilter==="All"||(phaseFilter==="Unassigned"?(!i.phaseId&&(!i.phase||i.phase==="Unassigned")):(String(i.phaseId)===String(phaseFilter)||(!i.phaseId&&i.phase===phaseFilter))))&&(String(i.title||"").toLowerCase().includes(query.toLowerCase())||String(i.id||"").toLowerCase().includes(query.toLowerCase())));
  const addWorkItem=()=>{
    if(!title.trim()){setNotice("Add a work item title before saving.");return;}
    if(plannedStart&&plannedEnd&&plannedEnd<plannedStart){setNotice("Planned end date must be on or after the planned start date.");return;}
    const nextNum=Math.max(100,...items.map(i=>Number(i.id.split("-")[1])||0))+1;
    const selectedPhase=phaseList.find(p=>String(p.id)===String(phaseId));
    const selectedDeliverable=deliverables.find(d=>String(d.id)===String(deliverableId));
    setItems([...items,{id:`NEX-${nextNum}`,title:title.trim(),type,status:"To do",priority,assignee,sprint,points:Math.max(0,Number(points)||0),plannedStart,plannedEnd,actualStart:"",actualEnd:"",parent:"—",blocked:false,dependsOn:[],phaseId:phaseId||"",phase:selectedPhase?.name||"Unassigned",deliverableId:deliverableId||"",deliverable:selectedDeliverable?.name||"None"}]);
    setTitle("");setPlannedStart("");setPlannedEnd("");setPhaseId("");setDeliverableId("");setShowForm(false);setNotice("Work item added.");
  };
  const dependencyWouldCycle=(itemId,nextDependencies)=>{
    const visit=(current,path=new Set())=>{
      if(current===itemId)return true;
      if(path.has(current))return false;
      const nextPath=new Set(path);nextPath.add(current);
      const record=items.find(x=>x.id===current);
      return (record?.dependsOn||[]).some(dep=>visit(dep,nextPath));
    };
    return nextDependencies.some(dep=>dep===itemId||visit(dep));
  };
  const updateItem=(id,patch)=>{
    const current=items.find(item=>item.id===id);
    const next={...current,...patch};
    if(patch.dependsOn&&dependencyWouldCycle(id,patch.dependsOn)){setNotice("That dependency would create a circular relationship. Choose another predecessor.");return;}
    if(next.plannedStart&&next.plannedEnd&&next.plannedEnd<next.plannedStart){setNotice("Planned end date must be on or after the planned start date.");return;}
    if(next.actualStart&&next.actualEnd&&next.actualEnd<next.actualStart){setNotice("Actual end date must be on or after the actual start date.");return;}
    setItems(items.map(i=>i.id===id?next:i));
  };
  const deleteWorkItem=(id)=>{
    const remaining=items.filter(item=>item.id!==id).map(item=>({...item,dependsOn:(Array.isArray(item.dependsOn)?item.dependsOn:[]).filter(dependencyId=>dependencyId!==id)}));
    setItems(remaining);
    setDetailId(null);
    setNotice("Work item deleted. References to it were removed from dependent items.");
  };
  React.useEffect(()=>{
    const validPhaseIds=new Set(phaseList.map(p=>String(p.id)));
    const validDeliverableIds=new Set(deliverables.map(d=>String(d.id)));
    const validItemIds=new Set(items.map(item=>item.id));
    let changed=false;
    const reconciled=items.map(item=>{
      let next=item;
      const safeDependencies=(Array.isArray(item.dependsOn)?item.dependsOn:[]).filter(id=>validItemIds.has(id)&&id!==item.id);
      if(!Array.isArray(item.dependsOn)||safeDependencies.length!==item.dependsOn.length){next={...next,dependsOn:safeDependencies};changed=true;}
      if(item.phaseId && !validPhaseIds.has(String(item.phaseId))){next={...next,phaseId:"",phase:"Unassigned"};changed=true;}
      if(item.deliverableId && !validDeliverableIds.has(String(item.deliverableId))){next={...next,deliverableId:"",deliverable:"None"};changed=true;}
      return next;
    });
    if(changed)setItems(reconciled);
  },[phaseList,deliverables,items]);
  const addSprint=()=>{
    if(!sprintName.trim()){setNotice("Enter a sprint name.");return;}
    if(sprintStart&&sprintEnd&&sprintEnd<sprintStart){setNotice("Sprint end date must be on or after its start date.");return;}
    const id=Math.max(0,...sprints.map(s=>s.id))+1;
    setSprints([...sprints,{id,name:sprintName.trim(),goal:sprintGoal.trim(),start:sprintStart,end:sprintEnd,status:"Planned",capacity:sprintCapacity===""?null:Math.max(0,Number(sprintCapacity))}]);
    setSprintName("");setSprintGoal("");setSprintStart("");setSprintEnd("");setSprintCapacity("");setShowSprintForm(false);setNotice("Sprint created.");
  };
  const startSprint=(id)=>{setSprints(sprints.map(s=>s.id===id?{...s,status:"Active"}:s));setSelectedSprint(id);setView("Sprint detail");setNotice("Sprint started.");};
  const finishSprint=(id)=>{setSprints(sprints.map(s=>s.id===id?{...s,status:"Completed"}:s));setNotice("Sprint marked complete. Review unfinished items and move them to a future sprint or backlog.");};
  const sprintItems=items.filter(i=>i.sprint===activeSprint?.name);
  const donePoints=sprintItems.filter(i=>i.status==="Done").reduce((n,i)=>n+i.points,0);
  const plannedPoints=sprintItems.reduce((n,i)=>n+i.points,0);
  const workTable=(rows)=> <div className="work-table-wrap"><table className="work-table"><thead><tr><th>Work item</th><th>Type</th><th>Status</th><th>Priority</th><th>Assignee</th><th>Phase</th><th>Deliverable</th><th>Sprint</th><th>Pts</th></tr></thead><tbody>{rows.map(i=><tr key={i.id} onClick={()=>setDetailId(i.id)}><td><span className="work-id">{i.id}</span><strong>{i.title}</strong>{i.blocked&&<Badge tone="orange">Blocked</Badge>}</td><td><Badge tone={i.type==="Epic"?"purple":i.type==="Story"?"blue":"gray"}>{i.type}</Badge></td><td><select value={i.status} onClick={e=>e.stopPropagation()} onChange={e=>updateItem(i.id,{status:e.target.value})}>{statusesFor(i.type).map(status=><option key={status}>{status}</option>)}</select></td><td><Badge tone={i.priority==="High"?"orange":"gray"}>{i.priority}</Badge></td><td>{i.assignee}</td><td>{phaseList.find(p=>String(p.id)===String(i.phaseId))?.name||i.phase||"Unassigned"}</td><td>{deliverables.find(d=>String(d.id)===String(i.deliverableId))?.name||i.deliverable||"—"}</td><td>{i.sprint}</td><td>{i.points}</td></tr>)}</tbody></table></div>;
  const allStatuses=[...new Set(items.flatMap(item=>statusesFor(item.type)))];
  const lanes=allStatuses;
  const selectedItem=items.find(i=>i.id===detailId);
  return <div className="work-workspace">
    <div className="work-heading"><div><div className="eyebrow">DELIVERY EXECUTION</div><h1>Work management</h1><p>Organize the backlog, coordinate delivery and track sprint progress.</p></div><button className="button primary" onClick={()=>{setShowForm(!showForm);setNotice("");}}><Plus size={15}/> Create work item</button></div>
    <div className="work-metrics"><div><span>Total work items</span><strong>{items.length}</strong><small>Across project backlog</small></div><div><span>In progress</span><strong>{items.filter(i=>i.status==="In progress").length}</strong><small>Currently being worked on</small></div><div><span>Blocked</span><strong>{items.filter(i=>i.blocked).length}</strong><small>Needs attention</small></div><div><span>Active sprint</span><strong>{sprints.filter(s=>s.status==="Active").length}</strong><small>Current execution cycle</small></div></div>
    <nav className="work-nav">{["Backlog","Board","Work Items & Timeline","Technical Plan","Knowledge Space"].map(v=><button key={v} className={view===v?"active":""} onClick={()=>{setView(v);setNotice("");}}>{v}</button>)}</nav>
    {notice&&<div className="plan-notice"><CheckCircle2 size={15}/>{notice}</div>}
    {showForm&&<div className="work-form"><div className="work-form-title"><strong>Create work item</strong><span>Choose a type, owner and sprint. Epic, Story and Task are the supported work item types.</span></div><div className="work-form-grid"><label>Title<input value={title} onChange={e=>setTitle(e.target.value)} placeholder="What needs to be done?"/></label><label>Type<select value={type} onChange={e=>setType(e.target.value)}><option>Epic</option><option>Story</option><option>Task</option></select></label><label>Priority<select value={priority} onChange={e=>setPriority(e.target.value)}><option>Low</option><option>Medium</option><option>High</option></select></label><label>Assignee<select value={assignee} onChange={e=>setAssignee(e.target.value)}><option>Unassigned</option>{people.map(person=><option key={person.id} value={person.name}>{person.name}</option>)}</select></label><label>Sprint<select value={sprint} onChange={e=>setSprint(e.target.value)}><option>Backlog</option>{sprints.map(s=><option key={s.id}>{s.name}</option>)}</select></label><label>Story points<input type="number" min="0" value={points} onChange={e=>setPoints(e.target.value)}/></label><label>Planned start (optional)<input type="date" value={plannedStart} onChange={e=>setPlannedStart(e.target.value)}/></label><label>Planned end (optional)<input type="date" min={plannedStart||undefined} value={plannedEnd} onChange={e=>setPlannedEnd(e.target.value)}/></label><label>Phase (optional)<select value={phaseId} onChange={e=>setPhaseId(e.target.value)}><option value="">Unassigned</option>{phaseList.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></label><label>Deliverable (optional)<select value={deliverableId} onChange={e=>setDeliverableId(e.target.value)}><option value="">None</option>{deliverables.map(d=><option key={d.id} value={d.id}>{d.name}</option>)}</select></label></div><div className="work-form-actions"><button className="button secondary" onClick={()=>setShowForm(false)}>Cancel</button><button className="button primary" onClick={addWorkItem}>Save work item</button></div></div>}
    {view==="Work Items & Timeline"&&<div className="panel work-panel"><SectionTitle title="Work items & timeline" subtitle="Review planned and actual dates, optional phase links and dependencies." action={<button className="button secondary" onClick={()=>setView("Sprints")}>Open sprint planning</button>}/><div className="work-toolbar"><div className="work-search"><Search size={14}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search work items"/></div><select value={phaseFilter} onChange={e=>setPhaseFilter(e.target.value)}><option value="All">All phases</option><option value="Unassigned">Unassigned</option>{phaseList.map(p=><option key={p.id} value={String(p.id)}>{p.name}</option>)}</select></div>{(dependencyIssues.length>0||milestoneImpacts.length>0)&&<div className="timeline-alerts"><strong>Schedule impact review</strong>{dependencyIssues.length>0&&<div><b>{dependencyIssues.length} dependency timing issue(s)</b>{dependencyIssues.map((issue,index)=><p key={index}><button className="text-button" onClick={()=>setDetailId(issue.item.id)}>{issue.item.id} · {issue.item.title}</button> depends on {issue.predecessor.id}. {issue.isLate?"Predecessor actual finish is later than planned.":"The successor starts before its predecessor is finished."}</p>)}</div>}{milestoneImpacts.length>0&&<div><b>{milestoneImpacts.length} potential milestone impact(s)</b>{milestoneImpacts.map((impact,index)=><p key={index}><button className="text-button" onClick={()=>setDetailId(impact.item.id)}>{impact.item.id} · {impact.item.title}</button> is planned to finish after <strong>{impact.milestone.name}</strong> ({impact.milestone.date}). Review the milestone date or task schedule.</p>)}</div>}</div>}<div className="work-table-wrap"><table className="work-table"><thead><tr><th>Work item</th><th>Planned start</th><th>Planned end</th><th>Actual start</th><th>Actual end</th><th>Depends on</th><th>Phase</th><th>Milestone impact</th></tr></thead><tbody>{filtered.map(i=>{const predecessors=(i.dependsOn||[]).map(id=>items.find(record=>record.id===id)).filter(Boolean);const impacted=milestoneImpacts.filter(entry=>entry.item.id===i.id);return <tr key={i.id} onClick={()=>setDetailId(i.id)}><td><span className="work-id">{i.id}</span><strong>{i.title}</strong></td><td>{i.plannedStart||"Not set"}</td><td>{i.plannedEnd||"Not set"}</td><td>{i.actualStart||"Not recorded"}</td><td>{i.actualEnd||"Not recorded"}</td><td>{predecessors.length?predecessors.map(p=>p.id).join(", "):"None"}</td><td>{phaseList.find(p=>String(p.id)===String(i.phaseId))?.name||i.phase||"Unassigned"}</td><td>{impacted.length?impacted.map(entry=>entry.milestone.name).join(", "):"—"}</td></tr>})}</tbody></table></div><div className="plan-footnote">Dates are optional. Dependency warnings identify schedule conflicts; milestone warnings compare task finish dates with linked milestones. No other task or milestone dates are changed automatically.</div></div>}
    {view==="Technical Plan"&&<TechnicalKnowledgePanel kind="Technical Plan" docs={docs} setDocs={setDocs} items={items} onOpenDocs={()=>setView("Knowledge Space")}/>}
    {view==="Knowledge Space"&&<TechnicalKnowledgePanel kind="Knowledge Space" docs={docs} setDocs={setDocs} items={items} onOpenDocs={()=>setView("Technical Plan")}/>}
    {view==="Backlog"&&<div className="panel work-panel"><SectionTitle title="Project backlog" subtitle="Prioritize and prepare work before assigning it to a sprint." action={<Badge tone="gray">{filtered.length} items</Badge>}/><div className="work-toolbar"><div className="work-search"><Search size={14}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search work items"/></div><select value={filter} onChange={e=>setFilter(e.target.value)}><option value="All">All statuses</option>{allStatuses.map(status=><option key={status}>{status}</option>)}</select><select value={phaseFilter} onChange={e=>setPhaseFilter(e.target.value)}><option value="All">All phases</option><option value="Unassigned">Unassigned</option>{phaseList.map(p=><option key={p.id} value={String(p.id)}>{p.name}</option>)}</select></div>{workTable(filtered)}<div className="work-footnote">Select a row to inspect its details. Status can be updated inline. Sample items are local to this prototype.</div></div>}
    {view==="Board"&&<div className="board-wrap">{lanes.map(lane=><div className="board-lane" key={lane}><div className="board-lane-head"><strong>{lane}</strong><Badge tone={lane==="Done"?"green":"gray"}>{items.filter(i=>i.status===lane).length}</Badge></div>{items.filter(i=>i.status===lane).map(i=><div className="board-card" key={i.id} onClick={()=>setDetailId(i.id)}><div className="board-card-top"><span>{i.id}</span><Badge tone={i.type==="Epic"?"purple":i.type==="Story"?"blue":"gray"}>{i.type}</Badge></div><strong>{i.title}</strong><div className="board-card-bottom"><Avatar initials={i.assignee==="Olivia Rhye"?"OR":i.assignee==="Phoenix Baker"?"PB":i.assignee==="Lana Steiner"?"LS":i.assignee==="Demi Wilkinson"?"DW":"?"}/><span>{i.assignee}</span><span className="board-points">{i.points} pts</span></div><label className="board-move" onClick={e=>e.stopPropagation()}>Move to<select value={i.status} onChange={e=>updateItem(i.id,{status:e.target.value})}>{statusesFor(i.type).map(status=><option key={status}>{status}</option>)}</select></label></div>)}</div>)}</div>}
    {view==="Sprints"&&<div className="panel work-panel">
 <SectionTitle title="Sprint planning" subtitle="Plan timeboxed iterations, set a goal and balance committed work against capacity." action={<div className="project-actions"><button className="button secondary" onClick={()=>setView("Work Items & Timeline")}>Back to Work Items & Timeline</button><button className="button primary" onClick={()=>setShowSprintForm(!showSprintForm)}><Plus size={14}/> Create sprint</button></div>}/>
 {showSprintForm&&<div className="sprint-create"><label>Sprint name<input value={sprintName} onChange={e=>setSprintName(e.target.value)} placeholder="e.g. Sprint 4"/></label><label>Sprint goal (optional)<input value={sprintGoal} onChange={e=>setSprintGoal(e.target.value)} placeholder="What outcome should this sprint achieve?"/></label><label>Start date (optional)<input type="date" value={sprintStart} onChange={e=>setSprintStart(e.target.value)}/></label><label>End date (optional)<input type="date" value={sprintEnd} onChange={e=>setSprintEnd(e.target.value)} min={sprintStart||undefined}/></label><label>Capacity in story points (optional)<input type="number" min="0" value={sprintCapacity} onChange={e=>setSprintCapacity(e.target.value)} placeholder="Only if your team estimates in points"/></label><button className="button primary" onClick={addSprint}>Save sprint</button></div>}
 <div className="sprint-list">{sprints.map(s=><div className="sprint-card" key={s.id}>
  <div className="sprint-card-main"><div className="sprint-card-title"><strong>{s.name}</strong><Badge tone={s.status==="Active"?"green":s.status==="Completed"?"gray":"blue"}>{s.status}</Badge></div>
   {s.goal&&<p>{s.goal}</p>}{(s.start||s.end)&&<span>{s.start||"Start date not set"} – {s.end||"End date not set"}</span>}
   {s.capacity!==null&&s.capacity!==undefined&&<div className="sprint-capacity"><div><span>Planned points</span><strong>{items.filter(i=>i.sprint===s.name).reduce((n,i)=>n+i.points,0)} / {s.capacity}</strong></div><Progress value={Math.min(100,s.capacity?items.filter(i=>i.sprint===s.name).reduce((n,i)=>n+i.points,0)/s.capacity*100:0)} color={items.filter(i=>i.sprint===s.name).reduce((n,i)=>n+i.points,0)>s.capacity?"orange":"blue"}/></div>}
  </div>
  <div className="sprint-card-side"><strong>{items.filter(i=>i.sprint===s.name).length}</strong><span>work items</span><button className="text-button" onClick={()=>{setSelectedSprint(s.id);setView("Sprint detail");}}>View sprint <ArrowUpRight size={13}/></button>{s.status==="Planned"&&<button className="button primary" onClick={()=>startSprint(s.id)}>Start sprint</button>}{s.status==="Active"&&<button className="button secondary" onClick={()=>{setSelectedSprint(s.id);finishSprint(s.id);}}>Complete sprint</button>}</div>
 </div>)}</div>
</div>}
{view==="Sprint detail"&&<div className="panel work-panel"><div className="sprint-detail-head"><div><button className="text-button" onClick={()=>setView("Sprints")}>← Back to sprint planning</button><div className="eyebrow">SPRINT EXECUTION</div><h2>{activeSprint?.name||"Select a sprint"}</h2><p>{activeSprint?.goal||"Choose a sprint from Sprint planning."}</p></div><select value={selectedSprint} onChange={e=>setSelectedSprint(Number(e.target.value))}>{sprints.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select></div>{activeSprint&&<><div className="sprint-detail-stats">{(activeSprint.start||activeSprint.end)&&<div><span>Dates</span><strong>{activeSprint.start||"Not set"} – {activeSprint.end||"Not set"}</strong></div>}{activeSprint.capacity!==null&&activeSprint.capacity!==undefined&&<div><span>Committed points / capacity</span><strong>{plannedPoints} / {activeSprint.capacity}</strong></div>}<div><span>Completed points</span><strong>{donePoints}</strong></div><div><span>Remaining items</span><strong>{sprintItems.filter(i=>i.status!=="Done").length}</strong></div></div><div className="sprint-burndown-note"><Activity size={17}/><div><strong>Sprint progress</strong><Progress value={plannedPoints?donePoints/plannedPoints*100:0}/><span>{plannedPoints?Math.round(donePoints/plannedPoints*100):0}% of committed story points completed. A day-by-day burndown chart requires dated sprint activity.</span></div></div><SectionTitle title="Sprint work items" subtitle="Update item status as work progresses."/><div className="work-table-wrap"><table className="work-table"><thead><tr><th>Work item</th><th>Type</th><th>Status</th><th>Assignee</th><th>Points</th></tr></thead><tbody>{sprintItems.map(i=><tr key={i.id}><td><span className="work-id">{i.id}</span><strong>{i.title}</strong></td><td>{i.type}</td><td><select value={i.status} onChange={e=>updateItem(i.id,{status:e.target.value})}>{statusesFor(i.type).map(status=><option key={status}>{status}</option>)}</select></td><td>{i.assignee}</td><td>{i.points}</td></tr>)}</tbody></table></div>{activeSprint.status==="Active"&&<button className="button secondary sprint-complete" onClick={()=>finishSprint(activeSprint.id)}>Complete sprint</button>}</>}</div>}
    {selectedItem&&<div className="work-detail-backdrop" onClick={()=>setDetailId(null)}>
 <div className="work-detail-drawer" onClick={e=>e.stopPropagation()}>
  <div className="drawer-head"><div><span>{selectedItem.id}</span><h2>{selectedItem.title}</h2></div><button className="icon-button" onClick={()=>setDetailId(null)}>×</button></div>
  <div className="drawer-fields">
   <label>Type<select value={selectedItem.type} onChange={e=>updateItem(selectedItem.id,{type:e.target.value})}><option>Epic</option><option>Story</option><option>Task</option></select></label>
   <label>Status<select value={selectedItem.status} onChange={e=>updateItem(selectedItem.id,{status:e.target.value})}>{statusesFor(selectedItem.type).map(status=><option key={status}>{status}</option>)}</select></label>
   <label>Priority<select value={selectedItem.priority} onChange={e=>updateItem(selectedItem.id,{priority:e.target.value})}><option>Low</option><option>Medium</option><option>High</option></select></label>
   <label>Assignee<select value={selectedItem.assignee||"Unassigned"} onChange={e=>updateItem(selectedItem.id,{assignee:e.target.value})}><option>Unassigned</option>{people.map(person=><option key={person.id} value={person.name}>{person.name}</option>)}</select></label>
   <label>Sprint<select value={selectedItem.sprint||"Backlog"} onChange={e=>updateItem(selectedItem.id,{sprint:e.target.value})}><option>Backlog</option>{sprints.map(sp=><option key={sp.id}>{sp.name}</option>)}</select></label>
   <label>Story points<input type="number" min="0" value={selectedItem.points||0} onChange={e=>updateItem(selectedItem.id,{points:Math.max(0,Number(e.target.value)||0)})}/></label>
   <label>Planned start<input type="date" value={selectedItem.plannedStart||""} onChange={e=>updateItem(selectedItem.id,{plannedStart:e.target.value})}/></label>
   <label>Planned end<input type="date" value={selectedItem.plannedEnd||""} onChange={e=>updateItem(selectedItem.id,{plannedEnd:e.target.value})}/></label>
   <label>Actual start<input type="date" value={selectedItem.actualStart||""} onChange={e=>updateItem(selectedItem.id,{actualStart:e.target.value})}/></label>
   <label>Actual end<input type="date" value={selectedItem.actualEnd||""} onChange={e=>updateItem(selectedItem.id,{actualEnd:e.target.value})}/></label>
   <label>Phase (optional)<select value={String(selectedItem.phaseId||"")} onChange={e=>{const phase=phaseList.find(x=>String(x.id)===e.target.value);updateItem(selectedItem.id,{phaseId:e.target.value,phase:phase?.name||"Unassigned"});}}><option value="">Unassigned</option>{phaseList.map(phase=><option key={phase.id} value={phase.id}>{phase.name}</option>)}</select></label>
   <label>Deliverable (optional)<select value={String(selectedItem.deliverableId||"")} onChange={e=>{const deliverable=deliverables.find(x=>String(x.id)===e.target.value);updateItem(selectedItem.id,{deliverableId:e.target.value,deliverable:deliverable?.name||"None"});}}><option value="">None</option>{deliverables.map(d=><option key={d.id} value={d.id}>{d.name}</option>)}</select></label>
   <label>Depends on (optional)<select multiple value={selectedItem.dependsOn||[]} onChange={e=>updateItem(selectedItem.id,{dependsOn:Array.from(e.target.selectedOptions,option=>option.value)})}>{items.filter(item=>item.id!==selectedItem.id).map(item=><option key={item.id} value={item.id}>{item.id} · {item.title}</option>)}</select><small>Circular dependencies are prevented.</small></label>
   <label>Blocker status<select value={selectedItem.blocked?"Blocked":"Not blocked"} onChange={e=>updateItem(selectedItem.id,{blocked:e.target.value==="Blocked"})}><option>Not blocked</option><option>Blocked</option></select></label>
   {selectedItem.blocked&&<><label>Blocker reason<input value={selectedItem.blockerReason||""} onChange={e=>updateItem(selectedItem.id,{blockerReason:e.target.value})}/></label><label>Blocker owner<input value={selectedItem.blockerOwner||""} onChange={e=>updateItem(selectedItem.id,{blockerOwner:e.target.value})}/></label><label>Resolution / next action<textarea value={selectedItem.blockerResolution||""} onChange={e=>updateItem(selectedItem.id,{blockerResolution:e.target.value})}/></label></>}
  </div>
  <div className="drawer-related"><strong>Relationships</strong><span>Phase: {phaseList.find(p=>String(p.id)===String(selectedItem.phaseId))?.name||"Unassigned"}</span><span>Deliverable: {deliverables.find(d=>String(d.id)===String(selectedItem.deliverableId))?.name||"None"}</span><span>Dependencies: {(selectedItem.dependsOn||[]).join(", ")||"None"}</span></div>
  <div className="drawer-actions"><button className="button danger" onClick={()=>deleteWorkItem(selectedItem.id)}>Delete work item</button><button className="button secondary drawer-close" onClick={()=>setDetailId(null)}>Close details</button></div>
 </div>
</div>}
  </div>;
}


function TeamWorkspace({people,setPeople}) {
  const [name,setName]=useState("");
  const [role,setRole]=useState("Contributor");
  const [allocation,setAllocation]=useState("0");
  const [weeklyCapacity,setWeeklyCapacity]=useState("");
  const [rate,setRate]=useState("");
  const [currency,setCurrency]=useState("USD");
  const [show,setShow]=useState(false);
  const update=(id,patch)=>setPeople(people.map(p=>p.id===id?{...p,...patch}:p));
  const completeCapacity=people.filter(p=>Number.isFinite(Number(p.weeklyCapacity))&&p.weeklyCapacity!==""&&Number.isFinite(Number(p.allocation)));
  const allocatedHours=completeCapacity.reduce((n,p)=>n+Number(p.weeklyCapacity)*Number(p.allocation)/100,0);
  const ratedMembers=people.filter(p=>p.rate!==""&&p.rate!==null&&p.rate!==undefined&&Number.isFinite(Number(p.rate)));
  const costCurrency=ratedMembers[0]?.currency||currency;
  const weeklyCost=ratedMembers.filter(p=>(p.currency||"USD")===costCurrency&&p.weeklyCapacity!==""&&p.weeklyCapacity!==undefined).reduce((n,p)=>n+Number(p.weeklyCapacity)*Number(p.allocation||0)/100*Number(p.rate),0);
  const add=()=>{
    if(!name.trim())return;
    setPeople([...people,{id:Date.now(),name:name.trim(),role,allocation:Math.max(0,Math.min(100,Number(allocation)||0)),weeklyCapacity:weeklyCapacity===""?"":Math.max(0,Number(weeklyCapacity)),rate:rate===""?"":Math.max(0,Number(rate)),currency}]);
    setName("");setAllocation("0");setWeeklyCapacity("");setRate("");setShow(false);
  };
  return <div className="module-workspace">
    <div className="module-heading"><div><div className="eyebrow">PROJECT RESOURCES</div><h1>Team</h1><p>Manage project members, responsibilities, capacity and labor cost.</p></div><button className="button primary" onClick={()=>setShow(!show)}><Plus size={15}/> Add member</button></div>
    <div className="module-kpis">
      <div><span>Members</span><strong>{people.length}</strong><small>Project team</small></div>
      <div><span>Allocated hours / week</span><strong>{completeCapacity.length?allocatedHours.toLocaleString()+"h":"—"}</strong><small>Based on entered capacity</small></div>
      <div><span>Average allocation</span><strong>{(people.length?Math.round(people.reduce((n,p)=>n+Number(p.allocation||0),0)/people.length):0)}%</strong><small>Across listed members</small></div>
      <div><span>Weekly planned labor cost</span><strong>{ratedMembers.length?costCurrency+" "+weeklyCost.toLocaleString():"—"}</strong><small>Requires cost rate and weekly capacity</small></div>
    </div>
    {show&&<div className="module-form"><strong>Add project member</strong><div className="module-form-grid">
      <label>Name<input value={name} onChange={e=>setName(e.target.value)} placeholder="Employee name"/></label>
      <label>Role<select value={role} onChange={e=>setRole(e.target.value)}><option>Contributor</option><option>Project Manager</option><option>Reviewer</option><option>Approver</option><option>Stakeholder</option></select></label>
      <label>Allocation (%)<input type="number" min="0" max="100" value={allocation} onChange={e=>setAllocation(e.target.value)}/></label>
      <label>Weekly capacity (hours)<input type="number" min="0" value={weeklyCapacity} onChange={e=>setWeeklyCapacity(e.target.value)} placeholder="Enter capacity"/></label>
      <label>Hourly cost rate<input type="number" min="0" value={rate} onChange={e=>setRate(e.target.value)} placeholder="Optional"/></label>
      <label>Currency<select value={currency} onChange={e=>setCurrency(e.target.value)}>{["USD","INR","AED","EUR","GBP"].map(c=><option key={c}>{c}</option>)}</select></label>
    </div><div className="module-form-actions"><button className="button secondary" onClick={()=>setShow(false)}>Cancel</button><button className="button primary" onClick={add}>Add member</button></div></div>}
    <section className="panel module-panel"><h2>Project members and allocation</h2><div className="module-table-wrap"><table className="module-table"><thead><tr><th>Member</th><th>Role</th><th>Allocation</th><th>Weekly capacity</th><th>Hourly cost</th><th>Weekly cost</th></tr></thead><tbody>{people.map(p=>{
      const capacity=p.weeklyCapacity!==undefined&&p.weeklyCapacity!==""?Number(p.weeklyCapacity):null;
      const allocated=capacity===null?null:capacity*Number(p.allocation||0)/100;
      const hasRate=p.rate!==""&&p.rate!==null&&p.rate!==undefined&&Number.isFinite(Number(p.rate));
      return <tr key={p.id}>
        <td><strong>{p.name}</strong></td><td>{p.role}</td>
        <td><input aria-label={p.name+" allocation percentage"} type="number" min="0" max="100" value={p.allocation??0} onChange={e=>update(p.id,{allocation:Math.max(0,Math.min(100,Number(e.target.value)||0))})}/><Progress value={Number(p.allocation||0)} color={p.allocation>90?"orange":"blue"}/></td>
        <td><input aria-label={p.name+" weekly capacity"} type="number" min="0" value={capacity??""} placeholder="—" onChange={e=>update(p.id,{weeklyCapacity:e.target.value===""?"":Math.max(0,Number(e.target.value))})}/></td>
        <td><div className="team-rate-cell"><select aria-label={p.name+" currency"} value={p.currency||"USD"} onChange={e=>update(p.id,{currency:e.target.value})}>{["USD","INR","AED","EUR","GBP"].map(c=><option key={c}>{c}</option>)}</select><input aria-label={p.name+" hourly cost rate"} type="number" min="0" value={hasRate?p.rate:""} placeholder="—" onChange={e=>update(p.id,{rate:e.target.value===""?"":Math.max(0,Number(e.target.value))})}/></div></td>
        <td>{allocated!==null&&hasRate?(p.currency||"USD")+" "+(allocated*Number(p.rate)).toLocaleString():"—"}</td>
      </tr>;
    })}</tbody></table></div><div className="module-footnote">Cost rates are employee-level inputs. Weekly labor cost is calculated only when capacity and rate are available; rates in different currencies are not combined. Actual labor cost requires recorded actual hours.</div></section>
  </div>;
}
function ControlsWorkspace({rows,setRows}){const [show,setShow]=useState(false),[title,setTitle]=useState(""),[requester,setRequester]=useState(""),[impact,setImpact]=useState("Scope"),[reason,setReason]=useState("");const add=()=>{if(title.trim()){setRows([{id:"CR-"+Date.now(),title:title.trim(),requester:requester.trim()||"Not specified",impact,reason:reason.trim(),status:"Submitted",createdAt:new Date().toISOString()},...rows]);setTitle("");setRequester("");setReason("");setShow(false);}};const decide=(id,status)=>setRows(rows.map(r=>r.id===id?{...r,status}:r));return <div className="module-workspace"><div className="module-heading"><div><div className="eyebrow">PROJECT GOVERNANCE</div><h1>Change requests</h1><p>Assess changes to approved scope, schedule, effort, budget or quality.</p></div><button className="button primary" onClick={()=>setShow(!show)}><Plus size={15}/> Submit change request</button></div><div className="module-kpis"><div><span>Total requests</span><strong>{rows.length}</strong><small>Change register</small></div><div><span>Awaiting review</span><strong>{rows.filter(r=>r.status==="Submitted"||r.status==="Under review").length}</strong><small>Require assessment</small></div><div><span>Approved</span><strong>{rows.filter(r=>r.status==="Approved").length}</strong><small>Accepted changes</small></div><div><span>Rejected</span><strong>{rows.filter(r=>r.status==="Rejected").length}</strong><small>Not accepted</small></div></div>{show&&<div className="module-form"><strong>New change request</strong><div className="module-form-grid"><label className="span-two">Change title<input value={title} onChange={e=>setTitle(e.target.value)}/></label><label>Requester<input value={requester} onChange={e=>setRequester(e.target.value)} placeholder="Your name"/></label><label>Impact area<select value={impact} onChange={e=>setImpact(e.target.value)}><option>Scope</option><option>Schedule</option><option>Effort</option><option>Budget</option><option>Quality</option></select></label><label className="span-two">Reason<textarea value={reason} onChange={e=>setReason(e.target.value)}/></label></div><div className="module-form-actions"><button className="button secondary" onClick={()=>setShow(false)}>Cancel</button><button className="button primary" onClick={add}>Submit request</button></div></div>}<section className="panel module-panel"><h2>Change register</h2><div className="module-table-wrap"><table className="module-table"><thead><tr><th>Request</th><th>Requester</th><th>Impact</th><th>Status / decision</th></tr></thead><tbody>{rows.map(r=><tr key={r.id}><td><strong>{r.title}</strong><small className="cell-sub">{r.id}</small></td><td>{r.requester}</td><td>{r.impact}</td><td><select value={r.status} onChange={e=>decide(r.id,e.target.value)}><option>Submitted</option><option>Under review</option><option>Approved</option><option>Rejected</option><option>Withdrawn</option></select></td></tr>)}</tbody></table></div><div className="module-footnote">After approval, update the relevant plan elements and create a new baseline version. Controls contains Change Requests only; Risk and Issue Management are excluded.</div></section></div>}
function TechnicalKnowledgePanel({kind,docs,setDocs,items,onOpenDocs}){
  const isTechnical=kind==="Technical Plan";
  const category=kind;
  const [showForm,setShowForm]=useState(false);
  const [title,setTitle]=useState("");
  const [summary,setSummary]=useState("");
  const [linkedItem,setLinkedItem]=useState("");
  const [notice,setNotice]=useState("");
  const records=docs.filter(doc=>doc.category===category);
  const addRecord=()=>{
    if(!title.trim()){setNotice("Add a title before saving.");return;}
    const item=items.find(work=>work.id===linkedItem);
    const record={id:Date.now(),name:title.trim(),category,summary:summary.trim(),linkedWorkItemId:item?.id||"",linkedWorkItemTitle:item?.title||"",createdAt:new Date().toISOString(),status:"Draft"};
    setDocs([record,...docs]);setTitle("");setSummary("");setLinkedItem("");setShowForm(false);setNotice("Saved to the project Docs source of truth.");
  };
  return <div className="panel work-panel">
    <SectionTitle title={isTechnical?"Technical plan":"Knowledge space"} subtitle={isTechnical?"Record architecture decisions, integrations, constraints and technical delivery notes.":"Capture project knowledge, decisions, operating notes and reference material."} action={<div className="project-actions"><button className="button secondary" onClick={onOpenDocs}>Switch section</button><button className="button primary" onClick={()=>setShowForm(!showForm)}><Plus size={14}/> Add {isTechnical?"technical record":"knowledge record"}</button></div>}/>
    <div className="work-metrics"><div><span>{isTechnical?"Technical records":"Knowledge records"}</span><strong>{records.length}</strong><small>Saved in project Docs</small></div><div><span>Linked work items</span><strong>{records.filter(record=>record.linkedWorkItemId).length}</strong><small>Traceable delivery context</small></div><div><span>Drafts</span><strong>{records.filter(record=>record.status==="Draft").length}</strong><small>Can be reviewed and updated</small></div><div><span>Source of truth</span><strong>Docs</strong><small>No duplicate document store</small></div></div>
    {notice&&<div className="plan-notice">{notice}</div>}
    {showForm&&<div className="work-form"><div className="work-form-title"><strong>Add {isTechnical?"technical plan record":"knowledge record"}</strong><span>This record is stored in Docs and shown here as a linked view.</span></div><div className="work-form-grid"><label>Title<input value={title} onChange={event=>setTitle(event.target.value)} placeholder={isTechnical?"e.g. System architecture overview":"e.g. Stakeholder decision log"}/></label><label>Related work item (optional)<select value={linkedItem} onChange={event=>setLinkedItem(event.target.value)}><option value="">No linked work item</option>{items.map(item=><option key={item.id} value={item.id}>{item.id} · {item.title}</option>)}</select></label><label className="full-width">Summary / notes<textarea rows="3" value={summary} onChange={event=>setSummary(event.target.value)} placeholder={isTechnical?"Describe the decision, integration, constraint or technical approach.":"Capture useful context, decisions or reference notes."}/></label></div><div className="work-form-actions"><button className="button secondary" onClick={()=>setShowForm(false)}>Cancel</button><button className="button primary" onClick={addRecord}>Save record</button></div></div>}
    <div className="work-table-wrap"><table className="work-table"><thead><tr><th>Record</th><th>Summary</th><th>Related work item</th><th>Status</th><th>Created</th></tr></thead><tbody>{records.map(record=><tr key={record.id}><td><strong>{record.name}</strong></td><td>{record.summary||"No summary added"}</td><td>{record.linkedWorkItemId?record.linkedWorkItemId+" · "+record.linkedWorkItemTitle:"Not linked"}</td><td>{record.status||"Draft"}</td><td>{record.createdAt?new Date(record.createdAt).toLocaleDateString():"—"}</td></tr>)}</tbody></table>{records.length===0&&<div className="empty-state"><h3>No {isTechnical?"technical plan":"knowledge"} records yet</h3><p>Add a record to build this section. All records are stored in Docs and remain available from the project Documents tab.</p></div>}</div>
    <div className="plan-footnote">This is a structured view of records in Docs. File uploads and version history require the project storage integration.</div>
  </div>;
}
function DocsWorkspace({docs,setDocs,project={},scope=[],phaseList=[],deliverables=[],milestones=[],items=[],people=[]}){
 const [filter,setFilter]=useState("All"),[show,setShow]=useState(false),[category,setCategory]=useState("Project documents"),[notice,setNotice]=useState(""),[busy,setBusy]=useState(false);
 const cats=["Project documents","Requirements","Technical Plan","Design","Delivery","Handover","Knowledge Space"];
 const openDb=()=>new Promise((resolve,reject)=>{const r=indexedDB.open("nexus-project-files",1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains("files"))r.result.createObjectStore("files");};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});
 const saveFile=async(id,blob)=>{const db=await openDb();await new Promise((resolve,reject)=>{const tx=db.transaction("files","readwrite");tx.objectStore("files").put(blob,id);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});db.close();};
 const getFile=async id=>{const db=await openDb();const blob=await new Promise((resolve,reject)=>{const tx=db.transaction("files","readonly");const q=tx.objectStore("files").get(id);q.onsuccess=()=>resolve(q.result);q.onerror=()=>reject(q.error);});db.close();return blob;};
 const download=(blob,name)=>{if(!blob){setNotice("The file is not available in this browser.");return;}const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;a.click();URL.revokeObjectURL(url);};
 const upload=async e=>{const f=e.target.files&&e.target.files[0];if(!f)return;setBusy(true);try{const id=String(Date.now());await saveFile(id,f);setDocs(old=>[{id,name:f.name,category,size:f.size,mimeType:f.type,fileId:id,version:1,versions:[{version:1,fileId:id,fileName:f.name,uploadedAt:new Date().toISOString()}],createdAt:new Date().toISOString()},...old]);setNotice("File uploaded to this browser's local storage. It is not shared across devices.");setShow(false);}catch(err){setNotice("Upload failed: "+(err.message||"storage unavailable"));}finally{setBusy(false);e.target.value="";}};
 const addVersion=async(doc,e)=>{const f=e.target.files&&e.target.files[0];if(!f)return;setBusy(true);try{const id=String(Date.now());await saveFile(id,f);setDocs(old=>old.map(d=>d.id===doc.id?{...d,fileId:id,size:f.size,version:(d.version||1)+1,versions:[...(d.versions||[]),{version:(d.version||1)+1,fileId:id,fileName:f.name,uploadedAt:new Date().toISOString()}]}:d));setNotice("New document version saved.");}catch(err){setNotice("Version upload failed: "+(err.message||"storage unavailable"));}finally{setBusy(false);e.target.value="";}};
 const generateHandover=()=>{
  const rows=["# Project handover: "+(project.name||"Project"),"","Project code: "+(project.code||"—"),"Client: "+(project.client||"—"),"Owner: "+(project.owner||"—"),"Status: "+(project.status||"—"),"Dates: "+(project.start||"Not set")+" to "+(project.end||"Not set"),"","## Business need",project.businessNeed||"Not recorded","","## Objectives",...(project.objectives||[]).map(x=>"- "+x),"","## Scope",...(scope.length?scope.map(x=>"- ["+(x.type||"In scope")+"] "+x.name):["- No scope items recorded"]),"","## Phases",...(phaseList.length?phaseList.map(x=>"- "+x.name+" ("+(x.start||"start not set")+" to "+(x.end||"end not set")+")"):["- No phases recorded"]),"","## Deliverables",...(deliverables.length?deliverables.map(x=>"- "+x.name+" — "+(x.status||"Not started")):["- No deliverables recorded"]),"","## Milestones",...(milestones.length?milestones.map(x=>"- "+x.name+" — "+(x.date||"date not set")+" — "+(x.status||"Planned")):["- No milestones recorded"]),"","## Work items",...(items.length?items.map(x=>"- "+x.id+" "+x.title+" — "+x.status+" — "+(x.assignee||"Unassigned")):["- No work items recorded"]),"","## Team",...(people.length?people.map(x=>"- "+x.name+" — "+(x.role||"Role not set")):["- No team members recorded"]),"","## Source documents",...(docs.filter(x=>x.category!=="Handover").map(x=>"- "+x.name+" ("+x.category+", v"+(x.version||1)+")")),"","Review this generated handover against source records before formal sign-off."];
  const content=rows.join("\n");download(new Blob([content],{type:"text/markdown;charset=utf-8"}),(project.code||"project")+"-handover.md");
  setDocs(old=>[{id:"handover-"+Date.now(),name:"Project handover — "+(project.name||project.code),category:"Handover",version:1,generated:true,content,sourceCount:docs.filter(x=>x.category!=="Handover").length,createdAt:new Date().toISOString()},...old]);
  setNotice("Handover compiled from the current project records and downloaded as Markdown. Review it before sharing.");
 };
 const visible=docs.filter(d=>filter==="All"||d.category===filter);
 return <div className="module-workspace"><div className="module-heading"><div><div className="eyebrow">PROJECT KNOWLEDGE</div><h1>Documents</h1><p>Upload project files, maintain versions and compile handover from existing project records.</p></div><div className="module-heading-actions"><button className="button secondary" onClick={generateHandover}>Generate handover</button><button className="button primary" onClick={()=>setShow(!show)}><Plus size={15}/> Upload document</button></div></div>
 <div className="module-kpis"><div><span>Documents</span><strong>{docs.length}</strong><small>Project library</small></div><div><span>Technical plan</span><strong>{docs.filter(d=>d.category==="Technical Plan").length}</strong><small>Architecture records</small></div><div><span>Handover packs</span><strong>{docs.filter(d=>d.category==="Handover").length}</strong><small>Compiled artifacts</small></div><div><span>Knowledge space</span><strong>{docs.filter(d=>d.category==="Knowledge Space").length}</strong><small>Knowledge records</small></div></div>
 {notice&&<div className="plan-notice">{notice}</div>}
 {show&&<div className="module-form"><strong>Upload project document</strong><div className="module-form-grid"><label>Category<select value={category} onChange={e=>setCategory(e.target.value)}>{cats.map(c=><option key={c}>{c}</option>)}</select></label><label>Choose file<input type="file" onChange={upload} disabled={busy}/></label></div><div className="module-footnote">Files are stored in this browser with IndexedDB. They are not shared across users or devices until a shared storage service is connected.</div><button className="button secondary" onClick={()=>setShow(false)}>Close</button></div>}
 <section className="panel module-panel"><div className="module-panel-head"><div><h2>Project library</h2><p>Browse files, versions and generated artifacts.</p></div><select value={filter} onChange={e=>setFilter(e.target.value)}><option>All</option>{cats.map(c=><option key={c}>{c}</option>)}</select></div><div className="module-table-wrap"><table className="module-table"><thead><tr><th>Document</th><th>Category</th><th>Version</th><th>Updated</th><th>Actions</th></tr></thead><tbody>{visible.map(d=><tr key={d.id}><td><strong>{d.name}</strong><small>{d.size?Math.ceil(d.size/1024)+" KB":d.generated?"Generated from project records":"Project record"}</small></td><td>{d.category}</td><td>v{d.version||1}</td><td>{d.createdAt?new Date(d.createdAt).toLocaleDateString():"—"}</td><td><div className="project-actions">{d.fileId&&<button className="button secondary" onClick={async()=>download(await getFile(d.fileId),d.name)}>Download</button>}{d.content&&<button className="button secondary" onClick={()=>download(new Blob([d.content],{type:"text/markdown"}),d.name+".md")}>Download</button>}{d.fileId&&<label className="button secondary">New version<input hidden type="file" onChange={e=>addVersion(d,e)} disabled={busy}/></label>}</div></td></tr>)}</tbody></table>{visible.length===0&&<div className="empty-state"><h3>No documents in this category</h3><p>Upload a file or add knowledge records in Work.</p></div>}</div></section><div className="module-footnote">Handover compiles purpose, scope, phases, deliverables, milestones, work items, team and document references. Work's Technical Plan and Knowledge Space remain linked views of Docs records.</div></div>;
}
function ClosureWorkspace({project,onSave,deliverables,items,docs}){
 const [acceptedBy,setAcceptedBy]=useState(project.closure?.acceptedBy||""),[acceptanceDate,setAcceptanceDate]=useState(project.closure?.acceptanceDate||""),[notes,setNotes]=useState(project.closure?.notes||""),[exceptionReason,setExceptionReason]=useState(project.closure?.exceptionReason||""),[status,setStatus]=useState(project.status||"Not Started"),[holdReason,setHoldReason]=useState(project.holdReason||""),[notice,setNotice]=useState("");
 const pending=items.filter(x=>x.status!=="Done"),unaccepted=deliverables.filter(x=>!["Accepted","Completed","Done"].includes(x.status)),handover=docs.filter(x=>x.category==="Handover"),closed=project.status==="Completed";
 const canClose=!!acceptedBy.trim()&&!!acceptanceDate&&handover.length>0&&((pending.length===0&&unaccepted.length===0)||!!exceptionReason.trim());
 const close=()=>{const closure={acceptedBy:acceptedBy.trim(),acceptanceDate,notes:notes.trim(),exceptionReason:exceptionReason.trim(),closedAt:new Date().toISOString(),pendingWorkAtClosure:pending.map(x=>x.id),unacceptedDeliverablesAtClosure:unaccepted.map(x=>x.id)};onSave({status:"Completed",health:"Closed",closure,progress:items.length?Math.round(items.filter(x=>x.status==="Done").length/items.length*100):0,updated:Date.now()});setNotice("Project closed. Outstanding work items were not changed.");};
 return <section className="panel module-panel"><div className="module-heading"><div><div className="eyebrow">PROJECT LIFECYCLE</div><h2>Closure & archive</h2><p>Record acceptance and handover before closing the project.</p></div><Badge tone={closed?"green":"gray"}>{project.archived?"Archived":closed?"Closed":"Open"}</Badge></div>
 <div className="module-kpis"><div><span>Outstanding work</span><strong>{pending.length}</strong><small>Must be completed or formally accounted for</small></div><div><span>Unaccepted deliverables</span><strong>{unaccepted.length}</strong><small>Acceptance recorded in Plan</small></div><div><span>Handover records</span><strong>{handover.length}</strong><small>Generated in Docs</small></div></div>
 {closed?<><p className="module-footnote">Closed on {project.closure?.closedAt?new Date(project.closure.closedAt).toLocaleString():"date not recorded"} by {project.closure?.acceptedBy||"not recorded"}. Outstanding work remains visible in Work.</p>{project.archived?<button className="button secondary" onClick={()=>{onSave({archived:false,archivedAt:null,updated:Date.now()});setNotice("Project restored to the active directory.");}}>Restore project</button>:<button className="button secondary" onClick={()=>{onSave({archived:true,archivedAt:new Date().toISOString(),updated:Date.now()});setNotice("Project archived.");}}>Archive project</button>}</>:<><div className="module-form"><strong>Project status</strong><div className="module-form-grid"><label>Status<select value={status} onChange={e=>setStatus(e.target.value)}><option>Not Started</option><option>Planning</option><option>Active</option><option>On Hold</option></select></label>{status==="On Hold"&&<label>Hold reason<input value={holdReason} onChange={e=>setHoldReason(e.target.value)} placeholder="Why is work paused?"/></label>}</div><button className="button secondary" onClick={()=>{onSave({status,holdReason:status==="On Hold"?holdReason:"",updated:Date.now()});setNotice("Project status updated.");}}>Save project status</button></div><div className="module-form"><strong>Acceptance & closure record</strong><div className="module-form-grid"><label>Accepted by<input value={acceptedBy} onChange={e=>setAcceptedBy(e.target.value)} placeholder="Client / authorized approver"/></label><label>Acceptance date<input type="date" value={acceptanceDate} onChange={e=>setAcceptanceDate(e.target.value)}/></label><label className="span-two">Closure notes<textarea value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Final outcomes, operational ownership and closure notes."/></label>{(pending.length||unaccepted.length)>0&&<label className="span-two">Outstanding-item exception / disposition <em>Required while items remain open</em><textarea value={exceptionReason} onChange={e=>setExceptionReason(e.target.value)} placeholder="Explain why open work or unaccepted deliverables remain and who owns follow-up."/></label>}</div><div className="module-footnote">{!handover.length?"Generate a handover in Docs before closure. ":""}{pending.length?"Open tasks will retain their current status. ":""}{unaccepted.length?"Unaccepted deliverables need acceptance or a documented exception.":""}</div><button className="button primary" disabled={!canClose} onClick={close}>Close project</button></div></>}
 {notice&&<div className="plan-notice">{notice}</div>}</section>;
}
function ReportsWorkspace({scope=[],phaseList=[],deliverables=[],milestones=[],items=[],people=[]}){
  const [tab,setTab]=useState("Overview");
  const names=["Overview","Progress","Milestones","Effort & budget","Resources","Baseline variance"];
  const total=items.length,done=items.filter(x=>x.status==="Done").length,inProgress=items.filter(x=>x.status==="In progress").length,blocked=items.filter(x=>x.blocked).length;
  const progress=total?Math.round(done/total*100):null;
  const allocatedPeople=people.filter(p=>p.weeklyCapacity!==""&&p.weeklyCapacity!==undefined);
  const allocatedHours=allocatedPeople.reduce((n,p)=>n+Number(p.weeklyCapacity||0)*Number(p.allocation||0)/100,0);
  const costRows=people.filter(p=>p.rate!==""&&p.rate!==undefined&&p.rate!==null&&p.weeklyCapacity!==""&&p.weeklyCapacity!==undefined);
  const currencies=[...new Set(costRows.map(p=>p.currency||"USD"))];
  const costByCurrency=currencies.map(currency=>({currency,total:costRows.filter(p=>(p.currency||"USD")===currency).reduce((n,p)=>n+Number(p.weeklyCapacity||0)*Number(p.allocation||0)/100*Number(p.rate||0),0)}));
  const doneMilestones=milestones.filter(m=>m.status==="Completed"||m.status==="Done").length;
  const rows=items.map(x=>({...x,phaseName:phaseList.find(p=>String(p.id)===String(x.phaseId))?.name||x.phase||"Unassigned",deliverableName:deliverables.find(d=>String(d.id)===String(x.deliverableId))?.name||x.deliverable||"None"}));
  const metric=(label,value,detail)=><div className="module-kpi"><span>{label}</span><strong>{value}</strong><small>{detail}</small></div>;
  return <div className="module-workspace">
    <div className="module-heading"><div><div className="eyebrow">PROJECT INSIGHTS</div><h1>Reports</h1><p>Live summaries calculated from records in Plan, Work and Team.</p></div></div>
    <nav className="module-subnav">{names.map(n=><button key={n} className={tab===n?"active":""} onClick={()=>setTab(n)}>{n}</button>)}</nav>
    {tab==="Overview"&&<><div className="module-kpis">{metric("Scope items",scope.length,"Recorded in Plan")}{metric("Phases",phaseList.length,"Optional planning phases")}{metric("Deliverables",deliverables.length,"Recorded in Plan")}{metric("Work items",total,"Recorded in Work")}</div><section className="panel module-panel"><h2>Execution snapshot</h2>{total?<div className="module-kpis">{metric("Completed",done,progress+"% of work items")}{metric("In progress",inProgress,"Currently active")}{metric("Blocked",blocked,"Needs attention")}{metric("Completion",progress+"%","Based on completed work items")}</div>:<p>No work items have been recorded. Execution progress will appear when work is added.</p>}</section></>}
    {tab==="Progress"&&<section className="panel module-panel"><h2>Work progress</h2>{total?<><div className="module-kpis">{metric("Total",total,"Work items")}{metric("Done",done,"Completed items")}{metric("In progress",inProgress,"Active items")}{metric("Blocked",blocked,"Blocked items")}</div><div className="module-table-wrap"><table className="module-table"><thead><tr><th>Work item</th><th>Status</th><th>Phase</th><th>Deliverable</th></tr></thead><tbody>{rows.map(x=><tr key={x.id}><td><strong>{x.title}</strong><small>{x.id}</small></td><td>{x.status}</td><td>{x.phaseName}</td><td>{x.deliverableName}</td></tr>)}</tbody></table></div></>:<p>No work items recorded yet.</p>}</section>}
    {tab==="Milestones"&&<section className="panel module-panel"><h2>Milestone tracking</h2>{milestones.length?<><div className="module-kpis">{metric("Total milestones",milestones.length,"Recorded in Plan")}{metric("Completed",doneMilestones,"Explicitly marked completed")}{metric("Remaining",milestones.length-doneMilestones,"Not marked completed")}</div><div className="module-table-wrap"><table className="module-table"><thead><tr><th>Milestone</th><th>Phase</th><th>Target date</th><th>Visibility</th><th>Status</th></tr></thead><tbody>{milestones.map(m=><tr key={m.id}><td><strong>{m.name}</strong></td><td>{phaseList.find(p=>String(p.id)===String(m.phaseId))?.name||m.phase||"Unassigned"}</td><td>{m.date||"Not set"}</td><td>{m.visibility||"Internal"}</td><td>{m.status||"Not tracked"}</td></tr>)}</tbody></table></div></>:<p>No milestones recorded yet.</p>}</section>}
    {tab==="Effort & budget"&&<section className="panel module-panel"><h2>Effort and labor cost</h2>{allocatedPeople.length?<><p>Weekly planned capacity is calculated from employee capacity and allocation. This is not actual effort or a project budget.</p><div className="module-kpis">{metric("Allocated weekly hours",allocatedHours.toLocaleString()+"h","Entered capacity × allocation")}{metric("Members with cost data",costRows.length,"Rate and weekly capacity provided")}</div>{costByCurrency.length?<div className="module-table-wrap"><table className="module-table"><thead><tr><th>Currency</th><th>Estimated weekly labor cost</th></tr></thead><tbody>{costByCurrency.map(x=><tr key={x.currency}><td>{x.currency}</td><td>{x.total.toLocaleString()}</td></tr>)}</tbody></table></div>:<p>Enter employee cost rates to calculate labor cost.</p>}</>:<p>Enter team capacity and allocation in Team to calculate planned weekly effort. Project estimates, actual hours and approved budget are not yet connected.</p>}</section>}
    {tab==="Resources"&&<section className="panel module-panel"><h2>Resource allocation</h2>{people.length?<div className="module-table-wrap"><table className="module-table"><thead><tr><th>Member</th><th>Role</th><th>Allocation</th><th>Weekly capacity</th><th>Allocated hours</th><th>Rate</th></tr></thead><tbody>{people.map(p=><tr key={p.id}><td><strong>{p.name}</strong></td><td>{p.role}</td><td>{Number(p.allocation||0)}%</td><td>{p.weeklyCapacity!==""&&p.weeklyCapacity!==undefined?p.weeklyCapacity+"h":"—"}</td><td>{p.weeklyCapacity!==""&&p.weeklyCapacity!==undefined?(Number(p.weeklyCapacity)*Number(p.allocation||0)/100).toLocaleString()+"h":"—"}</td><td>{p.rate!==""&&p.rate!==undefined?(p.currency||"USD")+" "+p.rate:"—"}</td></tr>)}</tbody></table></div>:<p>No project members have been added.</p>}</section>}
    {tab==="Baseline variance"&&<section className="panel module-panel"><h2>Baseline variance</h2><p>No approved baseline has been recorded. Variance reporting will become available after a baseline is established and approved. Current plan values are not treated as an approved baseline.</p></section>}
  </div>;
}
function SettingsWorkspace({project,onSave}){
 const [tab,setTab]=useState("General"),[notice,setNotice]=useState("");
 const [projectName,setProjectName]=useState(project.name||""),[description,setDescription]=useState(project.description||"");
 const [workflowByType,setWorkflowByType]=useState(project.workflowByType||{Epic:["To do","In progress","Done"],Story:["To do","In progress","In review","Done"],Task:["To do","In progress","In review","Done"]});
 const [published,setPublished]=useState(project.workflowPublishedByType||{Epic:false,Story:false,Task:false});
 const [enabled,setEnabled]=useState(project.workflowActiveByType||{Epic:false,Story:false,Task:false});
 const [checks,setChecks]=useState(project.notificationPreferences||[true,true,true,false]);
 const [defaults,setDefaults]=useState(project.projectDefaults||{workView:"Board",effortUnit:"Hours",phaseProfile:"No default"});
 const [kind,setKind]=useState("Task"),sections=["General","Access & permissions","Workflows","Notifications","Integrations","Project defaults"];
 const save=()=>{onSave({name:projectName.trim()||project.name,description:description.trim(),workflowByType,workflowPublishedByType:published,workflowActiveByType:enabled,notificationPreferences:checks,projectDefaults:defaults});setNotice("Project settings saved.");};
 const statuses=workflowByType[kind]||[];
 return <div className="module-workspace"><div className="module-heading"><div><div className="eyebrow">PROJECT CONFIGURATION</div><h1>Settings</h1><p>Configure project information, work item workflows and collaboration preferences.</p></div><button className="button primary" onClick={save}>Save changes</button></div><div className="settings-layout"><nav className="settings-nav">{sections.map(x=><button key={x} className={tab===x?"active":""} onClick={()=>{setTab(x);setNotice("");}}>{x}</button>)}</nav><section className="panel settings-content">
 {tab==="General"&&<><h2>Project details</h2><label className="settings-field">Project name<input value={projectName} onChange={e=>setProjectName(e.target.value)}/></label><label className="settings-field">Description<textarea value={description} onChange={e=>setDescription(e.target.value)}/></label><div className="module-footnote">Dates and planning records remain managed in Plan.</div></>}
 {tab==="Access & permissions"&&<><h2>Roles and permissions</h2>{[["Project Manager","Manage project setup, plan and team"],["Contributor","Update assigned work and documents"],["Reviewer","Review submitted work and changes"],["Approver","Approve governed project changes"],["External stakeholder","View explicitly shared information"]].map(([r,d])=><div className="permission-row" key={r}><div><strong>{r}</strong><small>{d}</small></div><Badge tone="blue">Role template</Badge></div>)}<div className="module-footnote">These are role definitions only; enforcement requires authenticated organization accounts.</div></>}
 {tab==="Workflows"&&<><h2>Task workflows</h2><p className="module-copy">Configure independent status sequences for the fixed Epic, Story and Task types.</p><label className="settings-field">Work item type<select value={kind} onChange={e=>setKind(e.target.value)}><option>Epic</option><option>Story</option><option>Task</option></select></label>{statuses.map((v,i)=><div className="workflow-status" key={i}><span className="workflow-dot"/><input value={v} onChange={e=>setWorkflowByType(old=>({...old,[kind]:old[kind].map((x,j)=>i===j?e.target.value:x)}))}/><button className="row-remove" onClick={()=>setWorkflowByType(old=>({...old,[kind]:old[kind].filter((x,j)=>j!==i)}))}>Remove</button></div>)}<button className="button secondary" onClick={()=>setWorkflowByType(old=>({...old,[kind]:[...(old[kind]||[]),"New status"]}))}><Plus size={14}/> Add status</button><div className="workflow-publish"><label><input type="checkbox" checked={!!published[kind]} onChange={e=>setPublished(old=>({...old,[kind]:e.target.checked}))}/> Published</label><label><input type="checkbox" checked={!!enabled[kind]} onChange={e=>setEnabled(old=>({...old,[kind]:e.target.checked}))}/> Active</label></div><div className="module-footnote">Review in-flight work before publishing. Workflow settings are stored independently for each work item type.</div></>}
 {tab==="Notifications"&&<><h2>Project notifications</h2>{["Assignments and mentions","Change request submissions and decisions","Upcoming and overdue milestones","Weekly project summary"].map((v,i)=><label className="notification-row" key={v}>{v}<input type="checkbox" checked={!!checks[i]} onChange={e=>setChecks(old=>old.map((x,j)=>j===i?e.target.checked:x))}/></label>)}</>}
 {tab==="Integrations"&&<><h2>Integrations</h2>{[["File storage","Connect shared drives and document repositories"],["Calendar","Sync milestones and project dates"],["Development tools","Link repositories and delivery activity"]].map(([n,d])=><div className="permission-row" key={n}><div><strong>{n}</strong><small>{d}</small></div><Badge tone="gray">Not connected</Badge></div>)}<div className="module-footnote">External integrations are not connected in this browser build.</div></>}
 {tab==="Project defaults"&&<><h2>Project defaults</h2><label className="settings-field">Default work view<select value={defaults.workView} onChange={e=>setDefaults(x=>({...x,workView:e.target.value}))}><option>Board</option><option>Backlog</option><option>List</option></select></label><label className="settings-field">Effort unit<select value={defaults.effortUnit} onChange={e=>setDefaults(x=>({...x,effortUnit:e.target.value}))}><option>Hours</option><option>Days</option></select></label><label className="settings-field">Default phase profile<select value={defaults.phaseProfile} onChange={e=>setDefaults(x=>({...x,phaseProfile:e.target.value}))}><option>No default</option><option>Product delivery</option><option>Software delivery</option></select></label><div className="module-footnote">Phases remain optional and are configured in Plan.</div></>}
 {notice&&<div className="plan-notice">{notice}</div>}</section></div></div>;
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


function HomeDashboard({projects,onOpen,onDirectory,onCreate}) {
  const readProjectData=(project,key)=>{
    try {
      const value=JSON.parse(localStorage.getItem("nexus.project."+(project.id || project.code)+"."+key)||"[]");
      return Array.isArray(value)?value:[];
    } catch { return []; }
  };
  const visibleProjects=projects.filter(p=>!p.archived);
  const activeProjects=visibleProjects.filter(p=>["Active","In Progress"].includes(p.status));
  const plannedProjects=visibleProjects.filter(p=>["Planning","Not Started"].includes(p.status));
  const completedProjects=visibleProjects.filter(p=>p.status==="Completed");
  const upcoming=visibleProjects.flatMap(project=>readProjectData(project,"milestones")
    .filter(m=>m.date&&m.status!=="Completed")
    .map(m=>({...m,projectName:project.name,projectCode:project.code})))
    .sort((a,b)=>String(a.date).localeCompare(String(b.date))).slice(0,5);
  const recentProjects=[...visibleProjects].sort((a,b)=>(b.updated||0)-(a.updated||0)).slice(0,5);
  return <div className="entry-page">
    <div className="entry-heading"><div><div className="eyebrow">WORKSPACE HOME</div><h1>Workspace overview</h1><p>A current summary based on saved project records.</p></div><button className="button primary" onClick={onCreate}><Plus size={15}/> Create project</button></div>
    <div className="entry-kpis">
      <div><span>Total projects</span><strong>{projects.length}</strong><small>Saved in this workspace</small></div>
      <div><span>Active projects</span><strong>{activeProjects.length}</strong><small>Currently in execution</small></div>
      <div><span>Planning projects</span><strong>{plannedProjects.length}</strong><small>Not yet in execution</small></div>
      <div><span>Completed projects</span><strong>{completedProjects.length}</strong><small>Marked completed</small></div>
    </div>
    <div className="entry-grid">
      <section className="entry-panel"><div className="entry-panel-head"><div><h2>Recently updated projects</h2><p>Open a project to continue working.</p></div><button className="text-button" onClick={onDirectory}>All projects <ArrowUpRight size={14}/></button></div>
        {recentProjects.length?recentProjects.map(p=><button className="recent-project" key={p.code} onClick={()=>onOpen(p)}><span className="project-avatar small-project-avatar">{p.name.slice(0,2).toUpperCase()}</span><span><strong>{p.name}</strong><small>{p.code} · {p.owner||"No owner assigned"}</small></span><Badge tone={p.status==="Active"?"green":p.status==="On Hold"?"orange":"gray"}>{p.status}</Badge></button>):<div className="directory-empty"><FolderKanban size={24}/><strong>No projects yet</strong><span>Create a project to get started.</span><button className="button primary" onClick={onCreate}>Create project</button></div>}
      </section>
      <section className="entry-panel"><div className="entry-panel-head"><div><h2>Upcoming milestones</h2><p>Dates recorded in project plans.</p></div><CalendarClock size={17}/></div>
        {upcoming.length?upcoming.map((m,i)=><div className="deadline-row" key={m.id||i}><div className="deadline-date"><CalendarDays size={15}/></div><div><strong>{m.name||m.title||"Milestone"}</strong><small>{m.projectName} · {m.date}</small></div><Badge tone="blue">{m.status||"Planned"}</Badge></div>):<div className="directory-empty"><CalendarClock size={22}/><strong>No upcoming milestones</strong><span>Milestones will appear here when added to project plans.</span></div>}
      </section>
      <section className="entry-panel"><div className="entry-panel-head"><div><h2>Project portfolio</h2><p>Current distribution by status.</p></div><FolderKanban size={17}/></div>
        {[["Active",activeProjects.length],["Planning / Not started",plannedProjects.length],["Completed",completedProjects.length],["On hold",projects.filter(p=>p.status==="On Hold").length]].map(([label,count])=><div className="load-summary" key={label}><div><span>{label}</span><strong>{count}</strong></div><Progress value={projects.length?count/projects.length*100:0}/></div>)}
      </section>
      <section className="entry-panel"><div className="entry-panel-head"><div><h2>Project setup</h2><p>Continue planning where information is available.</p></div><Users size={17}/></div>
        {projects.slice(0,4).map(p=>{const team=readProjectData(p,"team");const phases=readProjectData(p,"phases");const work=readProjectData(p,"work");return <div className="personal-task" key={p.code}><span className="task-check"/><div><strong>{p.name}</strong><small>{team.length} team members · {phases.length} phases · {work.length} work items</small></div><Badge tone={team.length&&phases.length?"green":"gray"}>{team.length&&phases.length?"Setup started":"Setup pending"}</Badge></div>;})}
      </section>
    </div>
  </div>;
}

function ProjectDirectory({projects,onDetails,onCreate}) {
  const [mode,setMode]=useState("List");
  const [search,setSearch]=useState("");
  const [status,setStatus]=useState("All statuses");
  const [priority,setPriority]=useState("All priorities");
  const [owner,setOwner]=useState("All owners");
  const [client,setClient]=useState("All clients");
  const [health,setHealth]=useState("All health");
  const [sort,setSort]=useState("Recently updated");
  const [showArchived,setShowArchived]=useState(false);
  const owners=[...new Set(projects.map(p=>p.owner).filter(Boolean))].sort();
  const clients=[...new Set(projects.map(p=>p.client).filter(Boolean))].sort();
  const normalize=v=>String(v||"").toLowerCase().replace(/[_-]/g," ").trim();
  const visible=projects
    .filter(p=>showArchived?!!p.archived:!p.archived)
    .filter(p=>[p.name,p.code,p.owner,p.client,p.description].some(v=>String(v||"").toLowerCase().includes(search.toLowerCase())))
    .filter(p=>status==="All statuses"||normalize(p.status)===normalize(status))
    .filter(p=>priority==="All priorities"||p.priority===priority)
    .filter(p=>owner==="All owners"||p.owner===owner)
    .filter(p=>client==="All clients"||p.client===client)
    .filter(p=>health==="All health"||normalize(p.health)===normalize(health))
    .sort((a,b)=>sort==="Name A–Z"?String(a.name).localeCompare(String(b.name)):sort==="Target date"?String(a.end||"9999").localeCompare(String(b.end||"9999")):sort==="Progress"?(Number(b.progress)||0)-(Number(a.progress)||0):(b.updated||0)-(a.updated||0));
  const counts={active:projects.filter(p=>!p.archived&&["Active","In Progress"].includes(p.status)).length,planning:projects.filter(p=>!p.archived&&["Planning","Not Started"].includes(p.status)).length,completed:projects.filter(p=>!p.archived&&p.status==="Completed").length,onHold:projects.filter(p=>!p.archived&&p.status==="On Hold").length};
  const tone=p=>p.status==="Active"||p.status==="In Progress"?"green":p.status==="On Hold"?"orange":p.status==="Completed"?"blue":"gray";
  const clear=()=>{setSearch("");setStatus("All statuses");setPriority("All priorities");setOwner("All owners");setClient("All clients");setHealth("All health");};
  return <div className="entry-page project-directory-page">
    <div className="entry-heading"><div><div className="eyebrow">WORK MANAGEMENT / PORTFOLIO</div><h1>Project Directory</h1><p>Find, organize and monitor every project across your workspace.</p></div><button className="button primary" onClick={onCreate}><Plus size={15}/> Create project</button></div>
    <div className="entry-kpis">
      <div><span>Total projects</span><strong>{projects.filter(p=>!p.archived).length}</strong><small>In this workspace</small></div>
      <div><span>Active</span><strong>{counts.active}</strong><small>Currently executing</small></div>
      <div><span>Planning</span><strong>{counts.planning}</strong><small>Setup and planning</small></div>
      <div><span>Completed</span><strong>{counts.completed}</strong><small>Closed projects</small></div>
    </div>
    <section className="entry-panel directory-controls">
      <div className="directory-toolbar">
        <div className="directory-search"><Search size={15}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search name, code, client or owner"/></div>
        <select value={status} onChange={e=>setStatus(e.target.value)}><option>All statuses</option>{["Not Started","Planning","Active","On Hold","Completed"].map(x=><option key={x}>{x}</option>)}</select>
        <select value={priority} onChange={e=>setPriority(e.target.value)}><option>All priorities</option>{["Critical","High","Medium","Low"].map(x=><option key={x}>{x}</option>)}</select>
        <select value={owner} onChange={e=>setOwner(e.target.value)}><option>All owners</option>{owners.map(x=><option key={x}>{x}</option>)}</select>
        <select value={client} onChange={e=>setClient(e.target.value)}><option>All clients</option>{clients.map(x=><option key={x}>{x}</option>)}</select>
        <select value={health} onChange={e=>setHealth(e.target.value)}><option>All health</option>{["On track","At risk","Off track","Not assessed"].map(x=><option key={x}>{x}</option>)}</select>
        <select value={sort} onChange={e=>setSort(e.target.value)}><option>Recently updated</option><option>Name A–Z</option><option>Target date</option><option>Progress</option></select>
        <div className="directory-view"><button className={mode==="List"?"selected":""} onClick={()=>setMode("List")} aria-label="List view"><List size={15}/></button><button className={mode==="Grid"?"selected":""} onClick={()=>setMode("Grid")} aria-label="Grid view"><LayoutGrid size={15}/></button></div>
      </div>
      <div className="directory-filter-footer"><span>{visible.length} of {projects.filter(p=>showArchived?!!p.archived:!p.archived).length} projects</span><button className="text-button" onClick={clear}>Clear filters</button><label><input type="checkbox" checked={showArchived} onChange={e=>setShowArchived(e.target.checked)}/> Show archived</label></div>
    </section>
    {mode==="Grid"?<div className="project-directory-grid">{visible.map(p=><button className="directory-card" key={p.code} onClick={()=>onDetails(p)}><div className="directory-card-top"><span className="project-avatar small-project-avatar">{String(p.name||"P").slice(0,2).toUpperCase()}</span><Badge tone={tone(p)}>{p.status}</Badge></div><h3>{p.name}</h3><p>{p.code} · {p.client||"Client not specified"}</p><div className="directory-card-meta"><span>Owner <b>{p.owner||"Unassigned"}</b></span><span>Priority <b>{p.priority||"—"}</b></span></div><div className="directory-progress-head"><span>Progress</span><strong>{p.progress==null?"—":p.progress+"%"}</strong></div>{p.progress!=null&&<Progress value={p.progress}/>}<div className="directory-dates"><span>{p.start||"Start not set"}</span><span>{p.end||"Target not set"}</span></div><div className="directory-health-line"><span>Health</span><b>{p.health||"Not assessed"}</b></div></button>)}</div>:<div className="entry-panel directory-table-wrap"><table className="directory-table"><thead><tr><th>Project</th><th>Client</th><th>Owner</th><th>Status</th><th>Priority</th><th>Progress</th><th>Target date</th><th>Health</th></tr></thead><tbody>{visible.map(p=><tr key={p.code} onClick={()=>onDetails(p)} tabIndex="0" onKeyDown={e=>e.key==="Enter"&&onDetails(p)}><td><strong>{p.name}</strong><small>{p.code}</small></td><td>{p.client||"—"}</td><td>{p.owner||"Unassigned"}</td><td><Badge tone={tone(p)}>{p.status}</Badge></td><td>{p.priority||"—"}</td><td>{p.progress==null?"—":p.progress+"%"}</td><td>{p.end||"Not set"}</td><td>{p.health||"Not assessed"}</td></tr>)}</tbody></table></div>}
    {visible.length===0&&<div className="directory-empty"><FolderKanban size={25}/><strong>No projects match these filters</strong><span>Try adjusting your search or filters.</span><button className="button secondary" onClick={clear}>Clear filters</button></div>}
  </div>;
}

function ProjectDetails({project,onBack,onOpenWorkspace}) {
 const read=key=>{try{const raw=localStorage.getItem("nexus.project."+(project.id || project.code)+"."+key);if(raw!==null){const v=JSON.parse(raw);return Array.isArray(v)?v:[];}if(key==="scope" && Array.isArray(project.scopeItems)) return project.scopeItems;return [];}catch{return [];}};
 const scope=read("scope"),phases=read("phases"),deliverables=read("deliverables"),milestones=read("milestones"),work=read("work"),team=read("team"),docs=read("docs"),changes=read("changes");
 const trackable=work.filter(x=>x.type!=="Epic"),done=trackable.filter(x=>x.status==="Done").length;
 const calculated=trackable.length?Math.round(done/trackable.length*100):null;
 const detail=(label,value)=><div className="profile-detail"><span>{label}</span><strong>{value||"Not specified"}</strong></div>;
 const statusTone=project.status==="Active"?"green":project.status==="On Hold"?"orange":project.status==="Completed"?"blue":"gray";
 return <div className="entry-page project-details-page">
  <div className="entry-heading"><div><button className="text-button" onClick={onBack}>← Project Directory</button><div className="eyebrow">PROJECT PROFILE / {project.code}</div><h1>{project.name}</h1><p>{project.description||"Project profile, ownership, business context and delivery information."}</p></div><div className="project-actions"><button className="button secondary" onClick={onBack}>Back to directory</button><button className="button primary" onClick={onOpenWorkspace}>Open project workspace <ArrowUpRight size={15}/></button></div></div>
  <section className="panel profile-hero"><div className="profile-identity"><span className="project-avatar">{String(project.name||"P").slice(0,2).toUpperCase()}</span><div><div className="eyebrow">{project.code} · {project.type||"Project"}</div><h2>{project.name}</h2><p>{project.client||"Client not specified"} · {project.owner||"Project manager not assigned"}</p></div></div><div className="profile-status"><Badge tone={statusTone}>{project.status}</Badge><Badge tone={project.health==="On track"?"green":project.health==="At risk"?"orange":"gray"}>{project.health||"Not assessed"}</Badge><span className="profile-priority">Priority: {project.priority||"Not set"}</span></div></section>
  <div className="metric-grid profile-metrics">
   {[["Phases",phases.length],["Milestones",milestones.length],["Deliverables",deliverables.length],["Work items",work.length],["Team members",team.length],["Documents",docs.length],["Change requests",changes.length],["Calculated progress",calculated==null?"Not available":calculated+"%"]].map(([label,value])=><div className="metric-card" key={label}><div className="metric-head">{label}</div><div className="metric-value">{value}</div></div>)}
  </div>
  <div className="content-grid profile-content-grid">
   <section className="panel"><SectionTitle title="Project information" subtitle="Ownership, dates and classification."/><div className="profile-detail-grid">{detail("Client",project.client)}{detail("Project manager",project.owner)}{detail("Project type",project.type)}{detail("Priority",project.priority)}{detail("Start date",project.start)}{detail("Target completion",project.end)}{detail("Status",project.status)}{detail("Health",project.health)}</div></section>
   <section className="panel"><SectionTitle title="Business context" subtitle="Why the project exists and what it should achieve."/><div className="profile-long-field"><span>Business need</span><p>{project.businessNeed||"Not provided"}</p></div><div className="profile-long-field"><span>Objectives</span>{project.objectives?.length?<ul>{project.objectives.map((x,i)=><li key={i}>{x}</li>)}</ul>:<p>Not provided</p>}</div><div className="profile-long-field"><span>Expected outcomes</span>{project.outcomes?.length?<ul>{project.outcomes.map((x,i)=><li key={i}>{x}</li>)}</ul>:<p>Not provided</p>}</div></section>
   <section className="panel"><SectionTitle title="Scope at a glance" subtitle="Initial scope captured during project creation."/><div className="overview-compact-list">{scope.length?scope.slice(0,6).map(x=><div key={x.id}><span>{x.name}</span><Badge tone={x.type==="In scope"?"green":"gray"}>{x.type}</Badge></div>):<p className="description">Scope has not been added yet.</p>}</div></section>
   <section className="panel"><SectionTitle title="Delivery structure" subtitle="Planning records connected to this project."/><div className="profile-detail-grid">{detail("Phases",phases.length)}{detail("Deliverables",deliverables.length)}{detail("Milestones",milestones.length)}{detail("Work items",work.length)}</div><button className="text-button" onClick={onOpenWorkspace}>Open project workspace <ArrowUpRight size={14}/></button></section>
   <section className="panel"><SectionTitle title="Stakeholders" subtitle="Internal and external project participants."/><div className="overview-compact-list">{project.stakeholders?.length?project.stakeholders.map((x,i)=><div key={i}><span>{x}</span></div>):<p className="description">Stakeholders have not been recorded.</p>}</div></section>
   <section className="panel"><SectionTitle title="Recent project records" subtitle="A snapshot of saved activity across the workspace."/><div className="overview-compact-list"><div><span>Team members</span><strong>{team.length}</strong></div><div><span>Documents and artifacts</span><strong>{docs.length}</strong></div><div><span>Change requests</span><strong>{changes.length}</strong></div><div><span>Work completed</span><strong>{done} / {trackable.length}</strong></div></div></section>
  </div>
  <div className="profile-footer"><span>Project profile is a read-only summary. Manage records in the relevant project workspace tabs.</span><button className="button primary" onClick={onOpenWorkspace}>Open project workspace <ArrowUpRight size={15}/></button></div>
 </div>;
}

function CreateProject({onCancel,onCreate}) {
 const [step,setStep]=useState(1),[template,setTemplate]=useState("Blank project");
 const [details,setDetails]=useState({name:"",client:"",description:"",owner:"",priority:"Medium",start:"",end:"",type:"Software Development"});
 const [purpose,setPurpose]=useState({businessNeed:"",objectives:[],outcomes:[],inScope:[],outScope:[],stakeholders:[],justification:""});
 const [error,setError]=useState("");
 const [documentName,setDocumentName]=useState("");
 const [extracting,setExtracting]=useState(false);
 const [saving,setSaving]=useState(false);
 const [extractionNote,setExtractionNote]=useState("");
 const templates=[{name:"Blank project",desc:"Start with a clean project and configure the plan yourself.",config:"No predefined phases or work items"},{name:"Software development",desc:"A flexible starting point for a software delivery project.",config:"Suggested setup only; no records are pre-created"},{name:"Product launch",desc:"Coordinate launch activities across product and business teams.",config:"Suggested setup only; no records are pre-created"},{name:"Marketing campaign",desc:"Plan campaign work, approvals and delivery.",config:"Suggested setup only; no records are pre-created"}];
 const update=(key,value)=>setDetails(d=>({...d,[key]:value}));
 const updatePurpose=(key,value)=>setPurpose(p=>({...p,[key]:value}));
 const getSection=(text,labels)=>{
   for(const label of labels){
     const re=new RegExp("(?:^|\\n)\\s*"+label+"\\s*[:\\-]\\s*([^\\n]+)","i");
     const match=text.match(re); if(match?.[1]?.trim()) return match[1].trim();
   }
   return "";
 };
 const getList=(text,labels)=>{
   for(const label of labels){
     const re=new RegExp("(?:^|\\n)\\s*"+label+"\\s*[:\\-]?\\s*\\n((?:(?:\\s*[-•*]\\s*|\\s*\\d+[.)]\\s*).+\\n?)+)","i");
     const match=text.match(re);
     if(match?.[1]) return match[1].split("\n").map(x=>x.replace(/^\\s*(?:[-•*]|\\d+[.)])\\s*/,"").trim()).filter(Boolean);
   }
   return [];
 };
 const extractDocument=async(event)=>{
   const file=event.target.files?.[0]; if(!file) return;
   setError("");setExtractionNote("");setDocumentName(file.name);setExtracting(true);
   try{
     let text="";
     const lower=file.name.toLowerCase();
     if(file.type==="application/pdf"||lower.endsWith(".pdf")){
       const pdfjs=await import("pdfjs-dist");
       pdfjs.GlobalWorkerOptions.workerSrc=new URL("pdfjs-dist/build/pdf.worker.min.mjs",import.meta.url).toString();
       const data=new Uint8Array(await file.arrayBuffer());
       const pdf=await pdfjs.getDocument({data}).promise;
       const pages=[];
       for(let i=1;i<=pdf.numPages;i++){
         const page=await pdf.getPage(i);
         const content=await page.getTextContent();
         const lines=[];
         for(const item of content.items){
           if(!item.str?.trim())continue;
           const y=Math.round(item.transform?.[5]||0);
           let line=lines.find(entry=>Math.abs(entry.y-y)<=2);
           if(!line){line={y,parts:[]};lines.push(line);}
           line.parts.push({x:item.transform?.[4]||0,text:item.str});
         }
         pages.push(lines.sort((a,b)=>b.y-a.y).map(line=>line.parts.sort((a,b)=>a.x-b.x).map(part=>part.text).join(" ")).join("\n"));
       }
       text=pages.join("\n");
     }else if(file.type==="application/vnd.openxmlformats-officedocument.wordprocessingml.document"||lower.endsWith(".docx")){
       const mammoth=await import("mammoth/mammoth.browser");
       const result=await mammoth.extractRawText({arrayBuffer:await file.arrayBuffer()});text=result.value||"";
     }else{
       throw new Error("Please upload a PDF or DOCX document.");
     }
     if(!text.trim()) throw new Error("No selectable text was found. Scanned documents need OCR before they can be extracted.");
     const name=getSection(text,["Project Name","Project Title","Engagement Name","Assignment Name"]);
     const client=getSection(text,["Client Name","Customer Name","Organization","Organisation","Client"]);
     const description=getSection(text,["Project Description","Scope Overview","Overview","Background"]);
     const businessNeed=getSection(text,["Business Need","Business Problem","Purpose","Background"]);
     const justification=getSection(text,["Project Justification","Rationale","Business Case"]);
     const start=getSection(text,["Start Date","Proposed Start Date","Project Start"]);
     const end=getSection(text,["End Date","Target End Date","Completion Date","Project End"]);
     const objectives=getList(text,["Project Objectives","Objectives","Goals"]);
     const outcomes=getList(text,["Expected Outcomes","Outcomes","Deliverables/Outcomes"]);
     const inScope=getList(text,["In Scope","Scope Inclusions","Included Scope"]);
     const outScope=getList(text,["Out of Scope","Scope Exclusions","Excluded Scope"]);
     const stakeholders=getList(text,["Stakeholders","Key Stakeholders","Project Stakeholders"]);
     setDetails(d=>({...d,...(name?{name}:{}),...(client?{client}:{}),...(description?{description}:{}),...(start?{start:toDateInput(start)}:{}),...(end?{end:toDateInput(end)}:{})}));
     setPurpose(p=>({...p,...(businessNeed?{businessNeed}:{}),...(justification?{justification}:{}),...(objectives.length?{objectives}:{}),...(outcomes.length?{outcomes}:{}),...(inScope.length?{inScope}:{}),...(outScope.length?{outScope}:{}),...(stakeholders.length?{stakeholders}:{})}));
     const found=[name,client,description,businessNeed,justification,start,end,...objectives,...outcomes,...inScope,...outScope,...stakeholders].filter(Boolean).length;
     setExtractionNote(found?("Extracted "+found+" field(s) from the document. Review every prefilled value in Project details and Project purpose before creating the project. Nothing is saved until you confirm Create project."):"Document text was read, but no recognized project fields were found. You can continue and enter details manually.");
   }catch(e){setError(e.message||"Unable to read this document.");setExtractionNote("");}
   finally{setExtracting(false);event.target.value="";}
 };
 const toDateInput=value=>{
   const clean=String(value||"").trim();
   const iso=clean.match(/\\b(20\\d{2})[-/](\\d{1,2})[-/](\\d{1,2})\\b/);
   if(iso){const month=Number(iso[2]),day=Number(iso[3]);if(month>=1&&month<=12&&day>=1&&day<=31)return iso[1]+"-"+iso[2].padStart(2,"0")+"-"+iso[3].padStart(2,"0");}
   const dayFirst=clean.match(/\\b(\\d{1,2})[./-](\\d{1,2})[./-](20\\d{2})\\b/);
   if(dayFirst){const day=Number(dayFirst[1]),month=Number(dayFirst[2]);if(day>=1&&day<=31&&month>=1&&month<=12)return dayFirst[3]+"-"+String(month).padStart(2,"0")+"-"+String(day).padStart(2,"0");}
   const parsed=new Date(clean);return !Number.isNaN(parsed.getTime())?parsed.toISOString().slice(0,10):"";
 };
 const submit=async()=>{if(!details.name.trim()){setError("Project name is required.");setStep(2);return;}if(details.start&&details.end&&details.end<details.start){setError("End date must be on or after the start date.");setStep(2);return;}setSaving(true);setError("");try{await onCreate({...details,...purpose,template,sourceDocument:documentName||null});}catch(e){setError(e.message||"Unable to create project. Please try again.");}finally{setSaving(false);}};
 const next=()=>{setError("");if(step===2&&!details.name.trim()){setError("Project name is required.");return;}if(step===2&&details.start&&details.end&&details.end<details.start){setError("End date must be on or after the start date.");return;}setStep(Math.min(4,step+1));};
 return <div className="entry-page create-project-page"><div className="entry-heading"><div><div className="eyebrow">PROJECT INITIATION</div><h1>Create project</h1><p>Capture the project request and business context. Detailed planning happens inside the workspace.</p></div><button className="button secondary" onClick={onCancel}>Cancel</button></div>
 <div className="creation-progress">{["Choose template","Project details","Project purpose","Review & create"].map((label,i)=><button key={label} className={"creation-step "+(step===i+1?"active":step>i+1?"complete":"")} onClick={()=>i+1<step&&setStep(i+1)}><span>{step>i+1?"✓":i+1}</span>{label}</button>)}</div>
 <div className="create-project-layout"><section className="entry-panel create-project-form">
 {step===1&&<><div className="entry-panel-head"><div><h2>Choose a starting point</h2><p>Select a template or begin with a blank project. Template selection is optional.</p></div></div><div className="document-upload-panel"><div><strong>Prefill from an OMR or SOW</strong><p>Upload a PDF or DOCX and Nexus will extract available project information for you to review.</p></div><label className="button secondary upload-document-button">{extracting?"Reading document…":"Upload OMR / SOW"}<input type="file" accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={extractDocument} disabled={extracting}/></label>{documentName&&<span className="document-file-name">{documentName}</span>}{extractionNote&&<div className="extraction-note">{extractionNote}</div>}</div><div className="template-options">{templates.map(t=><button type="button" key={t.name} className={"template-option "+(template===t.name?"selected":"")} onClick={()=>setTemplate(t.name)}><span className="template-radio">{template===t.name?"✓":""}</span><strong>{t.name}</strong><small>{t.desc}</small><em>{t.config}</em></button>)}</div></>}
 {step===2&&<><div className="entry-panel-head"><div><h2>Project details</h2><p>Review the extracted information. Only the project name is required.</p></div></div><label>Project name <em>Required</em><input autoFocus value={details.name} onChange={e=>update("name",e.target.value)} placeholder="e.g. Customer Self-Service Portal"/></label><div className="create-form-two"><label>Client<input value={details.client} onChange={e=>update("client",e.target.value)} placeholder="Client or organization"/></label><label>Project owner<input value={details.owner} onChange={e=>update("owner",e.target.value)} placeholder="Enter project owner name"/></label></div><label>Project description<textarea value={details.description} onChange={e=>update("description",e.target.value)} placeholder="What is this project intended to achieve?"/></label><div className="create-form-two"><label>Priority<select value={details.priority} onChange={e=>update("priority",e.target.value)}>{["Low","Medium","High","Critical"].map(x=><option key={x}>{x}</option>)}</select></label><label>Project type<select value={details.type} onChange={e=>update("type",e.target.value)}>{["Software Development","Business Operations","Product Development","Marketing","Infrastructure","Other"].map(x=><option key={x}>{x}</option>)}</select></label></div><div className="create-form-two"><label>Start date<input type="date" value={details.start} onChange={e=>update("start",e.target.value)}/></label><label>End date<input type="date" value={details.end} onChange={e=>update("end",e.target.value)}/></label></div></>}
 {step===3&&<><div className="entry-panel-head"><div><h2>Project purpose</h2><p>Describe why the project exists and what it aims to achieve. These details seed the Overview and Plan.</p></div></div><label>Business need<textarea value={purpose.businessNeed} onChange={e=>updatePurpose("businessNeed",e.target.value)}/></label><label>Project objectives <span>One objective per line</span><textarea value={purpose.objectives.join("\n")} onChange={e=>updatePurpose("objectives",e.target.value.split("\n").filter(Boolean))}/></label><label>Expected outcomes <span>One outcome per line</span><textarea value={purpose.outcomes.join("\n")} onChange={e=>updatePurpose("outcomes",e.target.value.split("\n").filter(Boolean))}/></label><div className="create-form-two"><label>Initial scope <span>One item per line</span><textarea value={purpose.inScope.join("\n")} onChange={e=>updatePurpose("inScope",e.target.value.split("\n").filter(Boolean))}/></label><label>Out of scope <span>One item per line</span><textarea value={purpose.outScope.join("\n")} onChange={e=>updatePurpose("outScope",e.target.value.split("\n").filter(Boolean))}/></label></div><label>Stakeholders <span>One stakeholder group per line</span><textarea value={purpose.stakeholders.join("\n")} onChange={e=>updatePurpose("stakeholders",e.target.value.split("\n").filter(Boolean))}/></label><label>Project justification<textarea value={purpose.justification} onChange={e=>updatePurpose("justification",e.target.value)}/></label></>}
 {step===4&&<><div className="entry-panel-head"><div><h2>Review & create</h2><p>Review the initiation information before creating the project. You can edit it by returning to an earlier step.</p></div></div><div className="review-section"><h3>Template</h3><p>{template}</p></div><div className="review-section"><h3>Project details</h3><div className="review-grid">{[["Project name",details.name],["Client",details.client||"Not specified"],["Owner",details.owner],["Priority",details.priority],["Project type",details.type],["Dates",(details.start||"Not set")+" → "+(details.end||"Not set")]].map(([k,v])=><div key={k}><small>{k}</small><strong>{v}</strong></div>)}</div><p>{details.description||"No description added."}</p></div><div className="review-section"><h3>Business need</h3><p>{purpose.businessNeed||"Not provided"}</p><h3>Objectives</h3><ul>{purpose.objectives.map(x=><li key={x}>{x}</li>)}</ul><h3>Expected outcomes</h3><ul>{purpose.outcomes.map(x=><li key={x}>{x}</li>)}</ul><div className="review-grid"><div><h3>Initial scope</h3><ul>{purpose.inScope.map(x=><li key={x}>{x}</li>)}</ul></div><div><h3>Out of scope</h3><ul>{purpose.outScope.map(x=><li key={x}>{x}</li>)}</ul></div></div><h3>Stakeholders</h3><p>{purpose.stakeholders.join(", ")||"Not provided"}</p><h3>Project justification</h3><p>{purpose.justification||"Not provided"}</p>{documentName&&<p>Source document: {documentName}</p>}</div></>}
 {error&&<div className="form-error">{error}</div>}<div className="create-form-actions">{step>1&&<button className="button secondary" onClick={()=>{setError("");setStep(step-1)}}>Back</button>}<span className="create-step-spacer"/>{step<4?<button className="button primary" onClick={next}>Continue</button>:<button className="button primary" onClick={submit} disabled={saving}>{saving?"Creating project…":"Create project"}</button>}</div>
 </section><aside className="create-guidance"><div className="placeholder-icon"><Target size={22}/></div><h3>Progressive planning</h3><p>Project creation captures the request and initial context only. Do not configure detailed phases, tasks, deliverables, milestones, budgets or baselines here.</p><div className="guidance-step"><b>1</b><span>Initiate with a template and business context</span></div><div className="guidance-step"><b>2</b><span>Plan progressively inside Plan</span></div><div className="guidance-step"><b>3</b><span>Execute and monitor in the workspace</span></div></aside></div></div>;
}



function AuthScreen(){
 const [mode,setMode]=useState("signin"),[name,setName]=useState(""),[email,setEmail]=useState(""),[password,setPassword]=useState(""),[busy,setBusy]=useState(false),[message,setMessage]=useState(""),[error,setError]=useState("");
 const submit=async e=>{e.preventDefault();setBusy(true);setError("");setMessage("");try{
  if(mode==="signup"){const {data,error}=await supabase.auth.signUp({email:email.trim(),password,options:{data:{display_name:name.trim()}}});if(error)throw error;if(!data.session)setMessage("Account created. Check your email to confirm your address, then sign in.");}
  else{const {error}=await supabase.auth.signInWithPassword({email:email.trim(),password});if(error)throw error;}
 }catch(err){setError(err.message||"Authentication failed.");}finally{setBusy(false);}};
 return <div className="auth-page"><div className="auth-card"><div className="auth-brand"><div className="brand-mark">N</div><span>Nexus</span></div><div className="eyebrow">PROJECT MANAGEMENT WORKSPACE</div><h1>{mode==="signup"?"Create your Nexus account":"Welcome back"}</h1><p className="auth-subtitle">{mode==="signup"?"Create an account to start your secure project workspace.":"Sign in to access your workspace and projects."}</p><form onSubmit={submit}>{mode==="signup"&&<label>Your name<input value={name} onChange={e=>setName(e.target.value)} required autoComplete="name"/></label>}<label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required autoComplete="email"/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required minLength={8} autoComplete={mode==="signup"?"new-password":"current-password"}/></label>{error&&<div className="auth-error">{error}</div>}{message&&<div className="auth-message">{message}</div>}<button className="button primary auth-submit" disabled={busy}>{busy?"Please wait…":mode==="signup"?"Create account":"Sign in"}</button></form><div className="auth-switch">{mode==="signup"?"Already registered?":"New to Nexus?"}<button onClick={()=>{setMode(mode==="signup"?"signin":"signup");setError("");setMessage("");}}>{mode==="signup"?"Sign in":"Create an account"}</button></div><div className="auth-security"><ShieldCheck size={15}/> Workspace and project access is protected by database permissions.</div></div></div>;
}

const toProjectRecord=row=>({id:row.id,workspaceId:row.workspace_id,code:row.code,name:row.name,client:row.client||"",description:row.description||"",owner:row.owner_label||"",type:row.project_type||"Other",priority:row.priority||"Medium",status:row.status||"Not Started",health:"Not assessed",progress:0,start:row.start_date||"Not set",end:row.end_date||"Not set",businessNeed:row.business_need||"",justification:row.justification||"",templateName:row.template_name||"",projectData:row.project_data||{},isDemo:!!row.is_demo,updated:row.updated_at?new Date(row.updated_at).getTime():Date.now(),objectives:[],outcomes:[],stakeholders:[],scopeItems:[]});
const projectStorageKey=(project,key)=>"nexus.project."+(project.id||project.code)+"."+key;

function WorkspaceApp({user}){
 const [screen,setScreen]=useState("home"),[active,setActive]=useState("overview"),[menuOpen,setMenuOpen]=useState(false);
 const [workspace,setWorkspace]=useState(null),[projects,setProjects]=useState([]),[selectedProject,setSelectedProject]=useState(null);
 const [workspaceLoaded,setWorkspaceLoaded]=useState(false),[scope,setScope]=useState([]),[phaseList,setPhaseList]=useState([]),[deliverables,setDeliverables]=useState([]),[planMilestones,setPlanMilestones]=useState([]),[workItems,setWorkItems]=useState([]),[teamMembers,setTeamMembers]=useState([]),[changeRequests,setChangeRequests]=useState([]),[projectDocs,setProjectDocs]=useState([]);
 const [loading,setLoading]=useState(true),[appError,setAppError]=useState("");
 const current=tabs.find(t=>t.id===active)||tabs[0];
 const displayName=user.user_metadata?.display_name||user.email?.split("@")[0]||"Workspace member";
 const initials=displayName.split(/\s+/).map(x=>x[0]).join("").slice(0,2).toUpperCase()||"NX";
 const fetchProjects=async wid=>{const {data,error}=await supabase.from("projects").select("*").eq("workspace_id",wid).order("created_at",{ascending:false});if(error)throw error;const rows=(data||[]).map(toProjectRecord);setProjects(rows);return rows;};
 React.useEffect(()=>{let alive=true;const init=async()=>{setLoading(true);setAppError("");try{
  const {data:memberships,error}=await supabase.from("workspace_members").select("workspace_id,role").eq("user_id",user.id).order("created_at",{ascending:true}).limit(1);if(error)throw error;
  let wid=memberships?.[0]?.workspace_id;
  if(!wid){const {data,error:createError}=await supabase.rpc("create_workspace_for_current_user",{p_name:"My Workspace"});if(createError)throw createError;wid=data;}
  const {data:ws,error:wsError}=await supabase.from("workspaces").select("id,name,slug").eq("id",wid).single();if(wsError)throw wsError;
  if(!alive)return;setWorkspace(ws);await fetchProjects(wid);
 }catch(e){if(alive)setAppError(e.message||"Unable to load your workspace.");}finally{if(alive)setLoading(false);}};init();return()=>{alive=false;};},[user.id]);
 const loadBundle=async project=>{const results=await Promise.all([supabase.from("project_objectives").select("*").eq("project_id",project.id).order("sort_order"),supabase.from("project_stakeholders").select("*").eq("project_id",project.id).order("created_at"),supabase.from("scope_items").select("*").eq("project_id",project.id).order("sort_order")]);for(const r of results)if(r.error)throw r.error;
  const objectives=results[0].data||[],scopeItems=(results[2].data||[]).map(x=>({id:x.id,name:x.title,type:x.classification,phase:"Unassigned"}));
  return {...project,objectives:objectives.filter(x=>x.kind==="objective").map(x=>x.title),outcomes:objectives.filter(x=>x.kind==="outcome").map(x=>x.title),stakeholders:(results[1].data||[]).map(x=>x.name),scopeItems};
 };
 const readLocal=(project,key)=>{try{const raw=localStorage.getItem(projectStorageKey(project,key));const value=raw?JSON.parse(raw):[];return Array.isArray(value)?value:[];}catch{return [];}};
 const openProject=async(project,targetScreen="workspace")=>{setWorkspaceLoaded(false);setAppError("");try{const bundle=await loadBundle(project);setSelectedProject(bundle);setScope(bundle.scopeItems);setPhaseList(readLocal(bundle,"phases"));setDeliverables(readLocal(bundle,"deliverables"));setPlanMilestones(readLocal(bundle,"milestones"));setWorkItems(readLocal(bundle,"work"));setTeamMembers(readLocal(bundle,"team"));setChangeRequests(readLocal(bundle,"changes"));setProjectDocs(readLocal(bundle,"docs"));setActive("overview");setScreen(targetScreen);setWorkspaceLoaded(true);}catch(e){setAppError(e.message||"Unable to open project.");setWorkspaceLoaded(true);}};
 const persistScopeItems=async nextItems=>{
  if(!selectedProject?.id){setScope(nextItems);return;}
  try{
   const isUuid=value=>typeof value==="string"&&/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
   const existing=nextItems.filter(x=>isUuid(x.id));
   const newItems=nextItems.filter(x=>!isUuid(x.id));
   const nextIds=new Set(existing.map(x=>x.id));
   const removed=scope.filter(x=>isUuid(x.id)&&!nextIds.has(x.id)).map(x=>x.id);
   if(removed.length){const {error}=await supabase.from("scope_items").delete().eq("project_id",selectedProject.id).in("id",removed);if(error)throw error;}
   if(existing.length){const rows=existing.map((x,i)=>({id:x.id,project_id:selectedProject.id,title:x.name,classification:x.type||"In scope",sort_order:i+1}));const {error}=await supabase.from("scope_items").upsert(rows,{onConflict:"id"});if(error)throw error;}
   if(newItems.length){const rows=newItems.map((x,i)=>({project_id:selectedProject.id,title:x.name,classification:x.type||"In scope",sort_order:existing.length+i+1}));const {error}=await supabase.from("scope_items").insert(rows);if(error)throw error;}
   const {data,error}=await supabase.from("scope_items").select("*").eq("project_id",selectedProject.id).order("sort_order");if(error)throw error;
   const mapped=(data||[]).map(x=>({id:x.id,name:x.title,type:x.classification,phase:"Unassigned"}));
   setScope(mapped);setSelectedProject(old=>old?{...old,scopeItems:mapped}:old);
  }catch(e){setAppError("Scope could not be saved: "+(e.message||"Please retry."));}
 };
 const createProject=async data=>{if(!workspace?.id)throw new Error("Workspace is not ready.");setAppError("");try{
  const scopeItems=[...(data.inScope||[]).map((name,i)=>({name,classification:"In scope",ordinality:i+1})),...(data.outScope||[]).map((name,i)=>({name,classification:"Out of scope",ordinality:(data.inScope||[]).length+i+1}))];
  const {data:created,error}=await supabase.rpc("create_project_with_initial_data",{p_workspace_id:workspace.id,p_project:{name:data.name,client:data.client,description:data.description,owner:data.owner,priority:data.priority,start_date:data.start||null,end_date:data.end||null,project_type:data.type,purpose:data.businessNeed,business_need:data.businessNeed,justification:data.justification,template_name:data.template,source_document_name:data.sourceDocument||null},p_objectives:data.objectives||[],p_outcomes:data.outcomes||[],p_stakeholders:data.stakeholders||[],p_scope_items:scopeItems});
  if(error)throw error;const row=Array.isArray(created)?created[0]:created;if(!row?.id)throw new Error("Project creation did not return a saved record.");
  const mapped=toProjectRecord(row),bundle=await loadBundle(mapped);const {data:all,error:listError}=await supabase.from("projects").select("*").eq("workspace_id",workspace.id).order("created_at",{ascending:false});if(listError)throw listError;
  setProjects((all||[]).map(toProjectRecord));setSelectedProject(bundle);setScope(bundle.scopeItems);setPhaseList([]);setDeliverables([]);setPlanMilestones([]);setWorkItems([]);setTeamMembers([]);setChangeRequests([]);setProjectDocs([]);
  ["phases","deliverables","milestones","work","team","changes","docs","sprints"].forEach(k=>localStorage.setItem(projectStorageKey(mapped,k),"[]"));
  setActive("overview");setScreen("workspace");setWorkspaceLoaded(true);
 }catch(e){setAppError(e.message||"Unable to create project.");throw e;}};
 const saveProjectUpdates=async updates=>{if(!selectedProject?.id)return;const patch={};if("name"in updates)patch.name=updates.name;if("client"in updates)patch.client=updates.client;if("description"in updates)patch.description=updates.description;if("owner"in updates)patch.owner_label=updates.owner;if("status"in updates)patch.status=updates.status;if("priority"in updates)patch.priority=updates.priority;if("start"in updates)patch.start_date=updates.start||null;if("end"in updates)patch.end_date=updates.end||null;if(["health","closure","holdReason"].some(k=>k in updates))patch.project_data={...(selectedProject.projectData||{}),...updates};
  const {data,error}=await supabase.from("projects").update(patch).eq("id",selectedProject.id).select("*").single();if(error)throw error;
  const next={...toProjectRecord(data),objectives:selectedProject.objectives,outcomes:selectedProject.outcomes,stakeholders:selectedProject.stakeholders,scopeItems:selectedProject.scopeItems};setSelectedProject(next);setProjects(old=>old.map(p=>p.id===next.id?next:p));
 };
 React.useEffect(()=>{if(!workspaceLoaded||!selectedProject?.id)return;const rows={phases:phaseList,deliverables,milestones:planMilestones,work:workItems,team:teamMembers,changes:changeRequests,docs:projectDocs};Object.entries(rows).forEach(([key,value])=>{try{localStorage.setItem(projectStorageKey(selectedProject,key),JSON.stringify(value));}catch(e){console.error("Project cache write failed",e);}});},[workspaceLoaded,selectedProject?.id,phaseList,deliverables,planMilestones,workItems,teamMembers,changeRequests,projectDocs]);
 const signOut=()=>supabase.auth.signOut();
 const header=<header className="topbar"><div className="brand"><div className="brand-mark">N</div><span>Nexus</span><span className="brand-divider">/</span><span className="brand-product">Workspace</span></div><div className="topbar-right"><span className="signed-in-email">{user.email}</span><button className="button secondary signout-button" onClick={signOut}>Sign out</button></div></header>;
 const sidebar=(section)=><aside className="sidebar"><div className="workspace-switch"><div className="workspace-logo">{String(workspace?.name||"NX").slice(0,2).toUpperCase()}</div><div><strong>{workspace?.name||"Nexus Workspace"}</strong><span>Workspace</span></div></div><div className="side-label">WORKSPACE</div><button className={"side-link "+(screen==="home"?"active":"")} onClick={()=>setScreen("home")}><Home size={17}/> Home</button><button className={"side-link "+(["directory","create","project-detail"].includes(screen)?"active":"")} onClick={()=>setScreen("directory")}><FolderKanban size={17}/> Projects</button>{section==="project"&&selectedProject&&<><div className="side-label side-label-spaced">PROJECT</div><button className="side-link active"><LayoutDashboard size={17}/> {selectedProject.name}</button></>}<div className="sidebar-bottom"><div className="user-mini"><Avatar initials={initials}/><div><strong>{displayName}</strong><span>{user.email}</span></div></div></div></aside>;
 const shell=(section,children)=><>{header}<div className="app-body">{sidebar(section)}<main className="main-area">{appError&&<div className="app-alert">{appError}</div>}{children}</main></div></>;
 if(loading)return <>{header}<div className="auth-loading"><div className="loading-spinner"/><strong>Preparing your workspace…</strong></div></>;
 if(appError&&!workspace)return <>{header}<div className="auth-loading"><h2>Workspace unavailable</h2><p>{appError}</p><button className="button secondary" onClick={signOut}>Sign out</button></div></>;
 if(screen==="home")return shell("home",<HomeDashboard projects={projects} onOpen={p=>openProject(p)} onDirectory={()=>setScreen("directory")} onCreate={()=>setScreen("create")}/>);
 if(screen==="directory")return shell("directory",<ProjectDirectory projects={projects} onDetails={p=>openProject(p,"project-detail")} onCreate={()=>setScreen("create")}/>);
 if(screen==="create")return shell("directory",<CreateProject onCancel={()=>setScreen("directory")} onCreate={createProject}/>);
 if(screen==="project-detail")return shell("directory",selectedProject?<ProjectDetails project={selectedProject} onBack={()=>setScreen("directory")} onOpenWorkspace={()=>openProject(selectedProject,"workspace")}/>:<div className="auth-loading">Loading project…</div>);
 if(!selectedProject)return shell("directory",<div className="directory-empty"><FolderKanban size={24}/><strong>Select a project</strong><button className="button primary" onClick={()=>setScreen("directory")}>Open project directory</button></div>);
 if(!workspaceLoaded)return <>{header}<div className="auth-loading"><div className="loading-spinner"/><strong>Loading project records…</strong></div></>;
 return <div className="app-shell">{header}<div className="app-body">{sidebar("project")}<main className="main-area"><div className="breadcrumb"><button onClick={()=>setScreen("directory")}>Projects</button><ChevronRight size={14}/><strong>{selectedProject.name}</strong></div><div className="project-heading"><div className="project-title-wrap"><div className="project-avatar">{selectedProject.name.slice(0,2).toUpperCase()}</div><div><div className="project-name-line"><h1>{selectedProject.name}</h1><button className="icon-button"><MoreHorizontal size={19}/></button></div><div className="project-subline"><span>{selectedProject.code}</span><span className="sep">·</span><span className="owner-line"><Avatar initials={initials}/>{selectedProject.owner||displayName}</span><span className="sep">·</span><Badge tone={selectedProject.status==="Active"?"green":"gray"}>{selectedProject.status}</Badge><Badge tone="gray">{selectedProject.health}</Badge></div></div></div><div className="project-actions"><button className="button secondary" onClick={()=>setScreen("directory")}>All projects</button><button className="button primary" onClick={()=>setMenuOpen(!menuOpen)}><Plus size={16}/> Create new <ChevronDown size={14}/></button>{menuOpen&&<div className="create-menu"><button onClick={()=>{setActive("plan");setMenuOpen(false);}}>Open project plan</button><button onClick={()=>{setActive("work");setMenuOpen(false);}}>New work item</button><button onClick={()=>{setActive("controls");setMenuOpen(false);}}>Change request</button></div>}</div></div><div className="project-meta-strip"><div className="meta-item"><CalendarDays size={15}/><span>{selectedProject.start} – {selectedProject.end}</span></div><div className="meta-item"><Clock3 size={15}/><span>Project workspace</span></div></div><nav className="project-tabs" aria-label="Project sections">{tabs.map(t=><button key={t.id} className={"project-tab "+(active===t.id?"selected":"")} onClick={()=>setActive(t.id)}><t.icon size={16}/>{t.label}</button>)}</nav><div className="page-content">{active==="overview"?<><Overview project={selectedProject} scope={scope} phaseList={phaseList} deliverables={deliverables} planMilestones={planMilestones} workItems={workItems} onNavigate={setActive}/><ClosureWorkspace project={selectedProject} deliverables={deliverables} items={workItems} docs={projectDocs} onSave={saveProjectUpdates}/></>:active==="plan"?<PlanWorkspace scope={scope} setScope={persistScopeItems} phaseList={phaseList} setPhaseList={setPhaseList} deliverables={deliverables} setDeliverables={setDeliverables} planMilestones={planMilestones} setPlanMilestones={setPlanMilestones}/>:active==="work"?<WorkWorkspace key={selectedProject.id} projectCode={selectedProject.id} items={workItems} setItems={setWorkItems} phaseList={phaseList} deliverables={deliverables} planMilestones={planMilestones} docs={projectDocs} setDocs={setProjectDocs} workflowByType={selectedProject.workflowByType||{}} people={teamMembers}/>:active==="team"?<TeamWorkspace people={teamMembers} setPeople={setTeamMembers}/>:active==="controls"?<ControlsWorkspace rows={changeRequests} setRows={setChangeRequests}/>:active==="docs"?<DocsWorkspace docs={projectDocs} setDocs={setProjectDocs} project={selectedProject} scope={scope} phaseList={phaseList} deliverables={deliverables} milestones={planMilestones} items={workItems} people={teamMembers}/>:active==="reports"?<ReportsWorkspace scope={scope} phaseList={phaseList} deliverables={deliverables} milestones={planMilestones} items={workItems} people={teamMembers}/>:active==="settings"?<SettingsWorkspace key={selectedProject.id} project={selectedProject} onSave={saveProjectUpdates}/>:<PlaceholderTab tab={current}/>}</div></main></div></div>;
}

export default function App(){
 const [session,setSession]=useState(null),[authReady,setAuthReady]=useState(false),[authError,setAuthError]=useState("");
 React.useEffect(()=>{let alive=true;let subscription;
  const init=async()=>{
   try{
    const {data,error}=await supabase.auth.getSession();
    if(error)throw error;
    let activeSession=data?.session||null;
    if(!activeSession){
     const {data:anonymous,error:anonymousError}=await supabase.auth.signInAnonymously({options:{data:{display_name:"Nexus Demo User"}}});
     if(anonymousError)throw anonymousError;
     activeSession=anonymous.session;
    }
    if(alive)setSession(activeSession);
   }catch(error){if(alive)setAuthError(error.message||"Unable to start a demo workspace.");}
   finally{if(alive)setAuthReady(true);}
  };
  init();
  const listener=supabase.auth.onAuthStateChange((_event,next)=>{if(alive&&next)setSession(next);});
  subscription=listener.data.subscription;
  return()=>{alive=false;subscription?.unsubscribe();};
 },[]);
 if(!authReady)return <div className="auth-loading"><div className="loading-spinner"/><strong>Opening Nexus demo…</strong></div>;
 if(authError)return <div className="auth-page"><div className="auth-card"><div className="auth-brand"><div className="brand-mark">N</div><span>Nexus</span></div><h1>Demo access unavailable</h1><p className="auth-subtitle">{authError}</p><p className="auth-subtitle">Enable Anonymous Sign-Ins in Supabase Authentication → Providers, then refresh this page.</p><button className="button primary auth-submit" onClick={()=>window.location.reload()}>Try again</button></div></div>;
 return session?<WorkspaceApp key={session.user.id} user={session.user}/>:null;
}
