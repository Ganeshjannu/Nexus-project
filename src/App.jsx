import React, { useState } from "react";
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


const initialWorkItems = [
  {id:"NEX-101",title:"Customer account experience",type:"Epic",status:"In progress",priority:"High",assignee:"Olivia Rhye",sprint:"Sprint 2",points:13,parent:"—",blocked:false},
  {id:"NEX-102",title:"Build sign-up and login screens",type:"Story",status:"Done",priority:"High",assignee:"Phoenix Baker",sprint:"Sprint 1",points:5,parent:"NEX-101",blocked:false},
  {id:"NEX-103",title:"Implement email verification",type:"Task",status:"In progress",priority:"Medium",assignee:"Lana Steiner",sprint:"Sprint 2",points:3,parent:"NEX-102",blocked:false},
  {id:"NEX-104",title:"Add password reset flow",type:"Story",status:"To do",priority:"Medium",assignee:"Demi Wilkinson",sprint:"Sprint 2",points:5,parent:"NEX-101",blocked:false},
  {id:"NEX-105",title:"Product catalogue API",type:"Story",status:"In progress",priority:"High",assignee:"Lana Steiner",sprint:"Sprint 2",points:8,parent:"—",blocked:true},
  {id:"NEX-106",title:"Create product listing components",type:"Task",status:"To do",priority:"Low",assignee:"Phoenix Baker",sprint:"Backlog",points:3,parent:"NEX-105",blocked:false},
  {id:"NEX-107",title:"Checkout validation rules",type:"Task",status:"To do",priority:"Medium",assignee:"Unassigned",sprint:"Backlog",points:2,parent:"—",blocked:false},
];
const initialSprints = [
  {id:1,name:"Sprint 1",goal:"Complete core account experience and design handoff.",start:"2026-06-01",end:"2026-06-14",status:"Completed",capacity:24},
  {id:2,name:"Sprint 2",goal:"Deliver account flows and catalogue foundations.",start:"2026-06-15",end:"2026-06-28",status:"Active",capacity:32},
  {id:3,name:"Sprint 3",goal:"Complete checkout and prepare integration testing.",start:"2026-06-29",end:"2026-07-12",status:"Planned",capacity:30},
];
function WorkWorkspace() {
  const [view,setView]=useState("Backlog");
  const [items,setItems]=useState(initialWorkItems);
  const [sprints,setSprints]=useState(initialSprints);
  const [selectedSprint,setSelectedSprint]=useState(2);
  const [filter,setFilter]=useState("All");
  const [query,setQuery]=useState("");
  const [showForm,setShowForm]=useState(false);
  const [title,setTitle]=useState("");
  const [type,setType]=useState("Task");
  const [priority,setPriority]=useState("Medium");
  const [assignee,setAssignee]=useState("Unassigned");
  const [sprint,setSprint]=useState("Backlog");
  const [points,setPoints]=useState("3");
  const [notice,setNotice]=useState("");
  const [sprintName,setSprintName]=useState("");
  const [sprintGoal,setSprintGoal]=useState("");
  const [showSprintForm,setShowSprintForm]=useState(false);
  const [detailId,setDetailId]=useState(null);
  const activeSprint=sprints.find(s=>s.id===selectedSprint);
  const filtered=items.filter(i=>(filter==="All"||i.status===filter)&&(i.title.toLowerCase().includes(query.toLowerCase())||i.id.toLowerCase().includes(query.toLowerCase())));
  const addWorkItem=()=>{
    if(!title.trim()){setNotice("Add a work item title before saving.");return;}
    const nextNum=Math.max(100,...items.map(i=>Number(i.id.split("-")[1])||0))+1;
    setItems([...items,{id:`NEX-${nextNum}`,title:title.trim(),type,status:"To do",priority,assignee,sprint,points:Math.max(0,Number(points)||0),parent:"—",blocked:false}]);
    setTitle("");setShowForm(false);setNotice("Work item added to the backlog.");
  };
  const updateItem=(id,patch)=>setItems(items.map(i=>i.id===id?{...i,...patch}:i));
  const addSprint=()=>{
    if(!sprintName.trim()){setNotice("Enter a sprint name.");return;}
    const id=Math.max(0,...sprints.map(s=>s.id))+1;
    setSprints([...sprints,{id,name:sprintName.trim(),goal:sprintGoal||"Sprint goal not set.",start:"2026-07-13",end:"2026-07-26",status:"Planned",capacity:30}]);
    setSprintName("");setSprintGoal("");setShowSprintForm(false);setNotice("Sprint created.");
  };
  const startSprint=(id)=>{setSprints(sprints.map(s=>s.id===id?{...s,status:"Active"}:s));setSelectedSprint(id);setView("Sprint detail");setNotice("Sprint started.");};
  const finishSprint=(id)=>{setSprints(sprints.map(s=>s.id===id?{...s,status:"Completed"}:s));setNotice("Sprint marked complete. Review unfinished items and move them to a future sprint or backlog.");};
  const sprintItems=items.filter(i=>i.sprint===activeSprint?.name);
  const donePoints=sprintItems.filter(i=>i.status==="Done").reduce((n,i)=>n+i.points,0);
  const plannedPoints=sprintItems.reduce((n,i)=>n+i.points,0);
  const workTable=(rows)=> <div className="work-table-wrap"><table className="work-table"><thead><tr><th>Work item</th><th>Type</th><th>Status</th><th>Priority</th><th>Assignee</th><th>Sprint</th><th>Pts</th></tr></thead><tbody>{rows.map(i=><tr key={i.id} onClick={()=>setDetailId(i.id)}><td><span className="work-id">{i.id}</span><strong>{i.title}</strong>{i.blocked&&<Badge tone="orange">Blocked</Badge>}</td><td><Badge tone={i.type==="Epic"?"purple":i.type==="Story"?"blue":"gray"}>{i.type}</Badge></td><td><select value={i.status} onClick={e=>e.stopPropagation()} onChange={e=>updateItem(i.id,{status:e.target.value})}><option>To do</option><option>In progress</option><option>Done</option></select></td><td><Badge tone={i.priority==="High"?"orange":"gray"}>{i.priority}</Badge></td><td>{i.assignee}</td><td>{i.sprint}</td><td>{i.points}</td></tr>)}</tbody></table></div>;
  const lanes=["To do","In progress","Done"];
  const selectedItem=items.find(i=>i.id===detailId);
  return <div className="work-workspace">
    <div className="work-heading"><div><div className="eyebrow">DELIVERY EXECUTION</div><h1>Work management</h1><p>Organize the backlog, coordinate delivery and track sprint progress.</p></div><button className="button primary" onClick={()=>{setShowForm(!showForm);setNotice("");}}><Plus size={15}/> Create work item</button></div>
    <div className="work-metrics"><div><span>Total work items</span><strong>{items.length}</strong><small>Across project backlog</small></div><div><span>In progress</span><strong>{items.filter(i=>i.status==="In progress").length}</strong><small>Currently being worked on</small></div><div><span>Blocked</span><strong>{items.filter(i=>i.blocked).length}</strong><small>Needs attention</small></div><div><span>Active sprint</span><strong>{sprints.filter(s=>s.status==="Active").length}</strong><small>Current execution cycle</small></div></div>
    <nav className="work-nav">{["Backlog","Board","Sprints","Sprint detail"].map(v=><button key={v} className={view===v?"active":""} onClick={()=>{setView(v);setNotice("");}}>{v}</button>)}</nav>
    {notice&&<div className="plan-notice"><CheckCircle2 size={15}/>{notice}</div>}
    {showForm&&<div className="work-form"><div className="work-form-title"><strong>Create work item</strong><span>Choose a type, owner and sprint. Epic, Story and Task are the supported work item types.</span></div><div className="work-form-grid"><label>Title<input value={title} onChange={e=>setTitle(e.target.value)} placeholder="What needs to be done?"/></label><label>Type<select value={type} onChange={e=>setType(e.target.value)}><option>Epic</option><option>Story</option><option>Task</option></select></label><label>Priority<select value={priority} onChange={e=>setPriority(e.target.value)}><option>Low</option><option>Medium</option><option>High</option></select></label><label>Assignee<select value={assignee} onChange={e=>setAssignee(e.target.value)}><option>Unassigned</option><option>Olivia Rhye</option><option>Phoenix Baker</option><option>Lana Steiner</option><option>Demi Wilkinson</option></select></label><label>Sprint<select value={sprint} onChange={e=>setSprint(e.target.value)}><option>Backlog</option>{sprints.map(s=><option key={s.id}>{s.name}</option>)}</select></label><label>Story points<input type="number" min="0" value={points} onChange={e=>setPoints(e.target.value)}/></label></div><div className="work-form-actions"><button className="button secondary" onClick={()=>setShowForm(false)}>Cancel</button><button className="button primary" onClick={addWorkItem}>Save work item</button></div></div>}
    {view==="Backlog"&&<div className="panel work-panel"><SectionTitle title="Project backlog" subtitle="Prioritize and prepare work before assigning it to a sprint." action={<Badge tone="gray">{filtered.length} items</Badge>}/><div className="work-toolbar"><div className="work-search"><Search size={14}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search work items"/></div><select value={filter} onChange={e=>setFilter(e.target.value)}><option>All</option><option>To do</option><option>In progress</option><option>Done</option></select></div>{workTable(filtered)}<div className="work-footnote">Select a row to inspect its details. Status can be updated inline. Sample items are local to this prototype.</div></div>}
    {view==="Board"&&<div className="board-wrap">{lanes.map(lane=><div className="board-lane" key={lane}><div className="board-lane-head"><strong>{lane}</strong><Badge tone={lane==="Done"?"green":"gray"}>{items.filter(i=>i.status===lane).length}</Badge></div>{items.filter(i=>i.status===lane).map(i=><div className="board-card" key={i.id} onClick={()=>setDetailId(i.id)}><div className="board-card-top"><span>{i.id}</span><Badge tone={i.type==="Epic"?"purple":i.type==="Story"?"blue":"gray"}>{i.type}</Badge></div><strong>{i.title}</strong><div className="board-card-bottom"><Avatar initials={i.assignee==="Olivia Rhye"?"OR":i.assignee==="Phoenix Baker"?"PB":i.assignee==="Lana Steiner"?"LS":i.assignee==="Demi Wilkinson"?"DW":"?"}/><span>{i.assignee}</span><span className="board-points">{i.points} pts</span></div><label className="board-move" onClick={e=>e.stopPropagation()}>Move to<select value={i.status} onChange={e=>updateItem(i.id,{status:e.target.value})}><option>To do</option><option>In progress</option><option>Done</option></select></label></div>)}</div>)}</div>}
    {view==="Sprints"&&<div className="panel work-panel"><SectionTitle title="Sprint planning" subtitle="Plan timeboxed iterations, set a goal and balance committed work against capacity." action={<button className="button primary" onClick={()=>setShowSprintForm(!showSprintForm)}><Plus size={14}/> Create sprint</button>}/>{showSprintForm&&<div className="sprint-create"><label>Sprint name<input value={sprintName} onChange={e=>setSprintName(e.target.value)} placeholder="e.g. Sprint 4"/></label><label>Sprint goal<input value={sprintGoal} onChange={e=>setSprintGoal(e.target.value)} placeholder="What outcome should this sprint achieve?"/></label><button className="button primary" onClick={addSprint}>Save sprint</button></div>}<div className="sprint-list">{sprints.map(s=>{const assigned=items.filter(i=>i.sprint===s.name);const points=assigned.reduce((n,i)=>n+i.points,0);return <div className="sprint-card" key={s.id}><div className="sprint-card-main"><div className="sprint-card-title"><strong>{s.name}</strong><Badge tone={s.status==="Active"?"green":s.status==="Completed"?"gray":"blue"}>{s.status}</Badge></div><p>{s.goal}</p><span>{s.start} – {s.end}</span><div className="sprint-capacity"><div><span>Planned points</span><strong>{points} / {s.capacity}</strong></div><Progress value={Math.min(100,s.capacity?points/s.capacity*100:0)} color={points>s.capacity?"orange":"blue"}/><small>{points>s.capacity?"Over capacity":`${Math.max(0,s.capacity-points)} points capacity remaining`}</small></div></div><div className="sprint-card-side"><strong>{assigned.length}</strong><span>work items</span><button className="text-button" onClick={()=>{setSelectedSprint(s.id);setView("Sprint detail");}}>View sprint <ArrowUpRight size={13}/></button>{s.status==="Planned"&&<button className="button primary" onClick={()=>startSprint(s.id)}>Start sprint</button>}{s.status==="Active"&&<button className="button secondary" onClick={()=>{setSelectedSprint(s.id);finishSprint(s.id);}}>Complete sprint</button>}</div></div>})}</div></div>}
    {view==="Sprint detail"&&<div className="panel work-panel"><div className="sprint-detail-head"><div><div className="eyebrow">SPRINT EXECUTION</div><h2>{activeSprint?.name||"Select a sprint"}</h2><p>{activeSprint?.goal||"Choose a sprint from Sprint planning."}</p></div><select value={selectedSprint} onChange={e=>setSelectedSprint(Number(e.target.value))}>{sprints.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select></div>{activeSprint&&<><div className="sprint-detail-stats"><div><span>Dates</span><strong>{activeSprint.start} – {activeSprint.end}</strong></div><div><span>Committed points</span><strong>{plannedPoints} / {activeSprint.capacity}</strong></div><div><span>Completed points</span><strong>{donePoints}</strong></div><div><span>Remaining items</span><strong>{sprintItems.filter(i=>i.status!=="Done").length}</strong></div></div><div className="sprint-burndown-note"><Activity size={17}/><div><strong>Sprint progress</strong><Progress value={plannedPoints?donePoints/plannedPoints*100:0}/><span>{plannedPoints?Math.round(donePoints/plannedPoints*100):0}% of committed story points completed. A day-by-day burndown chart requires dated sprint activity.</span></div></div><SectionTitle title="Sprint work items" subtitle="Update item status as work progresses."/><div className="work-table-wrap"><table className="work-table"><thead><tr><th>Work item</th><th>Type</th><th>Status</th><th>Assignee</th><th>Points</th></tr></thead><tbody>{sprintItems.map(i=><tr key={i.id}><td><span className="work-id">{i.id}</span><strong>{i.title}</strong></td><td>{i.type}</td><td><select value={i.status} onChange={e=>updateItem(i.id,{status:e.target.value})}><option>To do</option><option>In progress</option><option>Done</option></select></td><td>{i.assignee}</td><td>{i.points}</td></tr>)}</tbody></table></div>{activeSprint.status==="Active"&&<button className="button secondary sprint-complete" onClick={()=>finishSprint(activeSprint.id)}>Complete sprint</button>}</>}</div>}
    {selectedItem&&<div className="work-detail-backdrop" onClick={()=>setDetailId(null)}><div className="work-detail-drawer" onClick={e=>e.stopPropagation()}><div className="drawer-head"><div><span>{selectedItem.id}</span><h2>{selectedItem.title}</h2></div><button className="icon-button" onClick={()=>setDetailId(null)}>×</button></div><div className="drawer-fields"><label>Type<select value={selectedItem.type} onChange={e=>updateItem(selectedItem.id,{type:e.target.value})}><option>Epic</option><option>Story</option><option>Task</option></select></label><label>Status<select value={selectedItem.status} onChange={e=>updateItem(selectedItem.id,{status:e.target.value})}><option>To do</option><option>In progress</option><option>Done</option></select></label><label>Priority<select value={selectedItem.priority} onChange={e=>updateItem(selectedItem.id,{priority:e.target.value})}><option>Low</option><option>Medium</option><option>High</option></select></label><label>Assignee<select value={selectedItem.assignee} onChange={e=>updateItem(selectedItem.id,{assignee:e.target.value})}><option>Unassigned</option><option>Olivia Rhye</option><option>Phoenix Baker</option><option>Lana Steiner</option><option>Demi Wilkinson</option></select></label><label>Sprint<select value={selectedItem.sprint} onChange={e=>updateItem(selectedItem.id,{sprint:e.target.value})}><option>Backlog</option>{sprints.map(s=><option key={s.id}>{s.name}</option>)}</select></label><label>Story points<input type="number" min="0" value={selectedItem.points} onChange={e=>updateItem(selectedItem.id,{points:Math.max(0,Number(e.target.value)||0)})}/></label></div><div className="drawer-related"><strong>Relationships</strong><span>Parent item: {selectedItem.parent}</span><span>{selectedItem.blocked?"This item is marked as blocked.":"No blocker recorded."}</span><span>Dependencies and parent-child editing will be connected in the integration pass.</span></div><button className="button secondary drawer-close" onClick={()=>setDetailId(null)}>Close details</button></div></div>}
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


function HomeDashboard({projects,onOpen,onDirectory,onCreate}) {
  return <div className="entry-page">
    <div className="entry-heading"><div><div className="eyebrow">WORKSPACE HOME</div><h1>Good morning, Olivia</h1><p>Here’s your personal view of work across the organization.</p></div><button className="button primary" onClick={onCreate}><Plus size={15}/> Create project</button></div>
    <div className="entry-kpis"><div><span>My open tasks</span><strong>12</strong><small>4 due this week</small></div><div><span>Active projects</span><strong>{projects.length}</strong><small>Across your workspace</small></div><div><span>Upcoming deadlines</span><strong>5</strong><small>Next 7 days</small></div><div><span>Workload</span><strong>82%</strong><small>Near planned capacity</small></div></div>
    <div className="entry-grid"><section className="entry-panel"><div className="entry-panel-head"><div><h2>My tasks</h2><p>Work assigned to you across projects</p></div><button className="text-button" onClick={onDirectory}>View projects <ArrowUpRight size={14}/></button></div><div className="personal-task"><span className="task-check"/><div><strong>Review checkout acceptance criteria</strong><small>E-commerce Platform · Today</small></div><Badge tone="orange">High</Badge></div><div className="personal-task"><span className="task-check"/><div><strong>Approve updated onboarding flow</strong><small>Customer Portal · Tomorrow</small></div><Badge tone="blue">Medium</Badge></div><div className="personal-task"><span className="task-check"/><div><strong>Share sprint retrospective notes</strong><small>Mobile App · Dec 22</small></div><Badge tone="gray">Low</Badge></div></section>
    <section className="entry-panel"><div className="entry-panel-head"><div><h2>Upcoming deadlines</h2><p>Milestones and due dates to watch</p></div><CalendarClock size={17}/></div><div className="deadline-row"><div className="deadline-date"><b>20</b><small>DEC</small></div><div><strong>Design review</strong><small>E-commerce Platform</small></div><Badge tone="orange">Tomorrow</Badge></div><div className="deadline-row"><div className="deadline-date"><b>23</b><small>DEC</small></div><div><strong>API integration complete</strong><small>Customer Portal</small></div><Badge tone="gray">4 days</Badge></div><div className="deadline-row"><div className="deadline-date"><b>27</b><small>DEC</small></div><div><strong>Release readiness</strong><small>Mobile App</small></div><Badge tone="gray">8 days</Badge></div></section>
    <section className="entry-panel"><div className="entry-panel-head"><div><h2>Recently accessed</h2><p>Pick up where you left off</p></div><button className="text-button" onClick={onDirectory}>All projects <ArrowUpRight size={14}/></button></div>{projects.slice(0,3).map(p=><button className="recent-project" key={p.code} onClick={()=>onOpen(p)}><span className="project-avatar small-project-avatar">{p.name.slice(0,2).toUpperCase()}</span><span><strong>{p.name}</strong><small>{p.code} · {p.owner}</small></span><Badge tone={p.status==="Active"?"green":"gray"}>{p.status}</Badge></button>)}</section>
    <section className="entry-panel"><div className="entry-panel-head"><div><h2>Workload summary</h2><p>Team allocation this week</p></div><Users size={17}/></div><div className="load-summary"><div><span>Olivia Rhye</span><strong>82%</strong></div><Progress value={82}/><div><span>Phoenix Baker</span><strong>74%</strong></div><Progress value={74}/><div><span>Lana Steiner</span><strong>96%</strong></div><Progress value={96} color="orange"/><div><span>Demi Wilkinson</span><strong>61%</strong></div><Progress value={61} color="green"/></div></section></div>
    <section className="entry-panel activity-entry"><div className="entry-panel-head"><div><h2>Recent activity</h2><p>Latest updates across your workspace</p></div></div><div className="activity-item"><Avatar initials="LB" color="peach"/><div><strong>Lana Steiner</strong> completed <b>API integration</b><span> E-commerce Platform · 24 minutes ago</span></div></div><div className="activity-item"><Avatar initials="PB" color="mint"/><div><strong>Phoenix Baker</strong> added a comment to <b>Design review</b><span> Customer Portal · 1 hour ago</span></div></div></section>
  </div>;
}
function ProjectDirectory({projects,onOpen,onCreate,onUpdate}) {
  const [mode,setMode]=useState("Grid");
  const [search,setSearch]=useState("");
  const [status,setStatus]=useState("All statuses");
  const [priority,setPriority]=useState("All priorities");
  const [sort,setSort]=useState("Recently updated");
  const visible=projects.filter(p=>(p.name.toLowerCase().includes(search.toLowerCase())||p.code.toLowerCase().includes(search.toLowerCase())||p.owner.toLowerCase().includes(search.toLowerCase()))&&(status==="All statuses"||p.status===status)&&(priority==="All priorities"||p.priority===priority)).sort((a,b)=>sort==="Name A–Z"?a.name.localeCompare(b.name):sort==="Progress"?b.progress-a.progress:b.updated-a.updated);
  return <div className="entry-page"><div className="entry-heading"><div><div className="eyebrow">WORK MANAGEMENT</div><h1>Projects</h1><p>Discover, track and manage all projects in your workspace.</p></div><button className="button primary" onClick={onCreate}><Plus size={15}/> Create project</button></div>
    <div className="directory-toolbar"><div className="directory-search"><Search size={15}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search projects or owners"/></div><select value={status} onChange={e=>setStatus(e.target.value)}><option>All statuses</option><option>Active</option><option>On hold</option><option>Completed</option></select><select value={priority} onChange={e=>setPriority(e.target.value)}><option>All priorities</option><option>High</option><option>Medium</option><option>Low</option></select><select value={sort} onChange={e=>setSort(e.target.value)}><option>Recently updated</option><option>Name A–Z</option><option>Progress</option></select><div className="directory-view"><button className={mode==="Grid"?"selected":""} onClick={()=>setMode("Grid")} aria-label="Grid view"><LayoutGrid size={15}/></button><button className={mode==="List"?"selected":""} onClick={()=>setMode("List")} aria-label="List view"><List size={15}/></button></div></div>
    <div className="directory-count">{visible.length} projects <span>·</span> {projects.filter(p=>p.status==="Active").length} active</div>
    {mode==="Grid"?<div className="project-directory-grid">{visible.map(p=><button className="directory-card" key={p.code} onClick={()=>onOpen(p)}><div className="directory-card-top"><span className="project-avatar small-project-avatar">{p.name.slice(0,2).toUpperCase()}</span><Badge tone={p.status==="Active"?"green":p.status==="On hold"?"orange":"gray"}>{p.status}</Badge></div><h3>{p.name}</h3><p>{p.code} · Owner: {p.owner}</p><div className="directory-card-meta"><span>Priority <b>{p.priority}</b></span><span>Health <b>{p.health}</b></span></div><div className="directory-progress-head"><span>Progress</span><strong>{p.progress}%</strong></div><Progress value={p.progress}/><div className="directory-dates"><span>{p.start}</span><span>{p.end}</span></div></button>)}</div>:<div className="entry-panel directory-table-wrap"><table className="directory-table"><thead><tr><th>Project</th><th>Owner</th><th>Status</th><th>Priority</th><th>Progress</th><th>Dates</th><th>Health</th></tr></thead><tbody>{visible.map(p=><tr key={p.code} onClick={()=>onOpen(p)}><td><strong>{p.name}</strong><small>{p.code}</small></td><td>{p.owner}</td><td><Badge tone={p.status==="Active"?"green":"gray"}>{p.status}</Badge></td><td>{p.priority}</td><td>{p.progress}%</td><td>{p.start} – {p.end}</td><td>{p.health}</td></tr>)}</tbody></table></div>}
    {visible.length===0&&<div className="directory-empty"><FolderKanban size={25}/><strong>No projects match these filters</strong><span>Try another search or clear your filters.</span><button className="button secondary" onClick={()=>{setSearch("");setStatus("All statuses");setPriority("All priorities");}}>Clear filters</button></div>}
  </div>;
}
function CreateProject({onCancel,onCreate}) {
  const [name,setName]=useState("");
  const [description,setDescription]=useState("");
  const [owner,setOwner]=useState("Olivia Rhye");
  const [priority,setPriority]=useState("Medium");
  const [template,setTemplate]=useState("Start from scratch");
  const [start,setStart]=useState("");
  const [end,setEnd]=useState("");
  const [error,setError]=useState("");
  const submit=()=>{if(!name.trim()){setError("Project name is required.");return;}if(start&&end&&end<start){setError("Target date must be on or after the start date.");return;}onCreate({name:name.trim(),description,owner,priority,template,start,end});};
  return <div className="entry-page create-project-page"><div className="entry-heading"><div><div className="eyebrow">NEW PROJECT</div><h1>Create a project</h1><p>Start with the essentials. You can complete detailed planning inside the project workspace later.</p></div><button className="button secondary" onClick={onCancel}>Cancel</button></div><div className="create-project-layout"><section className="entry-panel create-project-form"><div className="entry-panel-head"><div><h2>Project information</h2><p>Only a project name is required to get started.</p></div></div><label>Project name <em>Required</em><input autoFocus value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Customer portal redesign"/></label><label>Description <span>Optional</span><textarea value={description} onChange={e=>setDescription(e.target.value)} placeholder="What is this project intended to achieve?"/></label><div className="create-form-two"><label>Project owner<select value={owner} onChange={e=>setOwner(e.target.value)}><option>Olivia Rhye</option><option>Phoenix Baker</option><option>Lana Steiner</option><option>Demi Wilkinson</option></select></label><label>Priority<select value={priority} onChange={e=>setPriority(e.target.value)}><option>Low</option><option>Medium</option><option>High</option></select></label></div><div className="create-form-two"><label>Start date <span>Optional</span><input type="date" value={start} onChange={e=>setStart(e.target.value)}/></label><label>Target date <span>Optional</span><input type="date" value={end} onChange={e=>setEnd(e.target.value)}/></label></div><label>Template <span>Optional</span><select value={template} onChange={e=>setTemplate(e.target.value)}><option>Start from scratch</option><option>Software development</option><option>Product launch</option><option>Marketing campaign</option></select></label><small className="form-hint">A template can provide a starting structure. You can change the project plan at any time.</small>{error&&<div className="form-error">{error}</div>}<div className="create-form-actions"><button className="button secondary" onClick={onCancel}>Cancel</button><button className="button primary" onClick={submit}>Create project</button></div></section><aside className="create-guidance"><div className="placeholder-icon"><Target size={22}/></div><h3>Plan progressively</h3><p>Project creation is intentionally lightweight. Once created, open the workspace to define scope, phases, deliverables, milestones, work and team setup.</p><div className="guidance-step"><b>1</b><span>Create the project with essential details</span></div><div className="guidance-step"><b>2</b><span>Open the project workspace</span></div><div className="guidance-step"><b>3</b><span>Build the detailed plan when you're ready</span></div></aside></div></div>;
}


export default function App() {
  const [screen,setScreen]=useState("directory");
  const [active,setActive]=useState("overview");
  const [menuOpen,setMenuOpen]=useState(false);
  const [projects,setProjects]=useState([
    {...defaultProject,priority:"High",updated:3,description:"Build a scalable e-commerce platform.",start:"12 Feb 2026",end:"30 Sep 2026"},
    {name:"Customer Portal",code:"PRJ-025",owner:"Phoenix Baker",status:"Active",health:"At risk",progress:42,priority:"Medium",updated:2,start:"01 Apr 2026",end:"18 Dec 2026"},
    {name:"Mobile App",code:"PRJ-026",owner:"Lana Steiner",status:"On hold",health:"Needs attention",progress:28,priority:"High",updated:1,start:"15 May 2026",end:"15 Jan 2027"},
    {name:"Internal Operations Upgrade",code:"PRJ-027",owner:"Demi Wilkinson",status:"Completed",health:"On track",progress:100,priority:"Low",updated:0,start:"10 Jan 2026",end:"30 Aug 2026"}
  ]);
  const [selectedProject,setSelectedProject]=useState(defaultProject);
  const openProject=(p)=>{setSelectedProject(p);setActive("overview");setScreen("workspace");};
  const createProject=(data)=>{
    const n=Math.max(24,...projects.map(p=>Number(p.code.split("-")[1])||0))+1;
    const p={name:data.name,code:`PRJ-${n}`,owner:data.owner,status:"Active",health:"Not assessed",progress:0,priority:data.priority,updated:Date.now(),description:data.description,start:data.start||"Not set",end:data.end||"Not set",template:data.template};
    setProjects([p,...projects]);openProject(p);
  };
  const current=tabs.find(t=>t.id===active)||tabs[0];
  if(screen==="home") return <><header className="topbar"><div className="brand"><div className="brand-mark">N</div><span>Nexus</span><span className="brand-divider">/</span><span className="brand-product">Workspace</span></div><div className="topbar-right"><button className="search-trigger"><Search size={16}/><span>Search anything</span></button><Avatar initials="OR"/></div></header><div className="app-body"><aside className="sidebar"><div className="workspace-switch"><div className="workspace-logo">AC</div><div><strong>Acme Corporation</strong><span>Workspace</span></div></div><div className="side-label">WORKSPACE</div><button className="side-link active" onClick={()=>setScreen("home")}><Home size={17}/> Home</button><button className="side-link" onClick={()=>setScreen("directory")}><FolderKanban size={17}/> Projects</button><div className="sidebar-bottom"><div className="user-mini"><Avatar initials="OR"/><div><strong>Olivia Rhye</strong><span>Project Manager</span></div></div></div></aside><main className="main-area"><HomeDashboard projects={projects} onOpen={openProject} onDirectory={()=>setScreen("directory")} onCreate={()=>setScreen("create")}/></main></div></>;
  if(screen==="directory") return <><header className="topbar"><div className="brand"><div className="brand-mark">N</div><span>Nexus</span><span className="brand-divider">/</span><span className="brand-product">Workspace</span></div><div className="topbar-right"><button className="search-trigger"><Search size={16}/><span>Search anything</span></button><Avatar initials="OR"/></div></header><div className="app-body"><aside className="sidebar"><div className="workspace-switch"><div className="workspace-logo">AC</div><div><strong>Acme Corporation</strong><span>Workspace</span></div></div><div className="side-label">WORKSPACE</div><button className="side-link" onClick={()=>setScreen("home")}><Home size={17}/> Home</button><button className="side-link active" onClick={()=>setScreen("directory")}><FolderKanban size={17}/> Projects</button><div className="sidebar-bottom"><div className="user-mini"><Avatar initials="OR"/><div><strong>Olivia Rhye</strong><span>Project Manager</span></div></div></div></aside><main className="main-area"><ProjectDirectory projects={projects} onOpen={openProject} onCreate={()=>setScreen("create")}/></main></div></>;
  if(screen==="create") return <><header className="topbar"><div className="brand"><div className="brand-mark">N</div><span>Nexus</span><span className="brand-divider">/</span><span className="brand-product">Workspace</span></div><div className="topbar-right"><Avatar initials="OR"/></div></header><div className="app-body"><aside className="sidebar"><div className="workspace-switch"><div className="workspace-logo">AC</div><div><strong>Acme Corporation</strong><span>Workspace</span></div></div><div className="side-label">WORKSPACE</div><button className="side-link" onClick={()=>setScreen("home")}><Home size={17}/> Home</button><button className="side-link active" onClick={()=>setScreen("directory")}><FolderKanban size={17}/> Projects</button></aside><main className="main-area"><CreateProject onCancel={()=>setScreen("directory")} onCreate={createProject}/></main></div></>;
  return <div className="app-shell"><header className="topbar"><div className="brand"><div className="brand-mark">N</div><span>Nexus</span><span className="brand-divider">/</span><span className="brand-product">Workspace</span></div><div className="topbar-right"><button className="search-trigger"><Search size={16}/><span>Search anything</span><kbd>⌘ K</kbd></button><button className="top-icon" aria-label="Notifications"><Bell size={18}/><i/></button><Avatar initials="OR"/></div></header><div className="app-body"><aside className="sidebar"><div className="workspace-switch"><div className="workspace-logo">AC</div><div><strong>Acme Corporation</strong><span>Workspace</span></div><ChevronDown size={15}/></div><div className="side-label">WORKSPACE</div><button className="side-link" onClick={()=>setScreen("home")}><Home size={17}/> Home</button><button className="side-link active" onClick={()=>setScreen("directory")}><FolderKanban size={17}/> Projects</button><div className="side-label side-label-spaced">PROJECT</div><button className="side-link active"><LayoutDashboard size={17}/> {selectedProject.name}</button><div className="sidebar-bottom"><button className="side-link" onClick={()=>setScreen("directory")}><ChevronRight size={16}/> Back to projects</button><div className="user-mini"><Avatar initials="OR"/><div><strong>Olivia Rhye</strong><span>Project Manager</span></div></div></div></aside><main className="main-area"><div className="breadcrumb"><button onClick={()=>setScreen("directory")}>Projects</button><ChevronRight size={14}/><strong>{selectedProject.name}</strong></div><div className="project-heading"><div className="project-title-wrap"><div className="project-avatar">{selectedProject.name.slice(0,2).toUpperCase()}</div><div><div className="project-name-line"><h1>{selectedProject.name}</h1><button className="icon-button"><MoreHorizontal size={19}/></button></div><div className="project-subline"><span>{selectedProject.code}</span><span className="sep">·</span><span className="owner-line"><Avatar initials="OR"/> {selectedProject.owner}</span><span className="sep">·</span><Badge tone="green">{selectedProject.status}</Badge><Badge tone="blue">{selectedProject.health}</Badge></div></div></div><div className="project-actions"><button className="button secondary" onClick={()=>setScreen("directory")}>All projects</button><button className="button primary" onClick={()=>setMenuOpen(!menuOpen)}><Plus size={16}/> Create new <ChevronDown size={14}/></button>{menuOpen&&<div className="create-menu"><button onClick={()=>{setActive("plan");setMenuOpen(false);}}>Open project plan</button><button onClick={()=>{setActive("work");setMenuOpen(false);}}>New work item</button><button onClick={()=>{setActive("controls");setMenuOpen(false);}}>Change request</button></div>}</div></div><div className="project-meta-strip"><div className="meta-progress"><span>Project progress</span><Progress value={selectedProject.progress}/><strong>{selectedProject.progress}%</strong></div><div className="meta-item"><CalendarDays size={15}/><span>{selectedProject.start} – {selectedProject.end}</span></div><div className="meta-item"><Clock3 size={15}/><span>Project workspace</span></div></div><nav className="project-tabs" aria-label="Project sections">{tabs.map(t=><button key={t.id} className={`project-tab ${active===t.id?"selected":""}`} onClick={()=>setActive(t.id)}><t.icon size={16}/>{t.label}</button>)}</nav><div className="page-content">{active==="overview"?<Overview/>:active==="plan"?<PlanWorkspace/>:active==="work"?<WorkWorkspace/>:<PlaceholderTab tab={current}/>}</div></main></div></div>;
}
