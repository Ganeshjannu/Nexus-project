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
        <div className="page-content">{active === "overview" ? <Overview/> : <PlaceholderTab tab={current}/>}</div>
      </main>
    </div>
  </div>;
}