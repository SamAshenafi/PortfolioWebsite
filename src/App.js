import React, { useEffect, useState } from 'react';
import { profile, experience, projects, skills, designs } from './portfolioData';
import './App.css';

const asset = (path) => {
  if (typeof window !== 'undefined' && window.__PORTFOLIO_ASSETS__?.[path]) return window.__PORTFOLIO_ASSETS__[path];
  return `${process.env.PUBLIC_URL}/${path}`;
};
const sectionLinks = [{id:'work', title:'Experience'}, {id:'projects',title:'Projects'}, {id:'skills',title:'Skills'}, {id:'resume',title:'Résumé'}];
const filters = [{id:'all', title:'All projects'},{id:'it',title:'IT & systems'},{id:'software',title:'Software & data'},{id:'creative',title:'Creative'}];

function External({href,children,className=''}) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}<span aria-hidden="true" className="external-mark">↗</span></a>;
}
function ResumeLink({className='button primary',children='Download résumé'}) {
  return <a className={className} href={asset('Sam-Ashenafi-Public-Resume.pdf')} download="Sam-Ashenafi-Resume.pdf">{children}<span aria-hidden="true">↓</span></a>;
}
function Tags({items}) {return <ul className="tags" aria-label="Technologies">{items.map(item=><li key={item}>{item}</li>)}</ul>;}
function Nav({design}) {
  return <header className="masthead"><div className="mast-inner"><a className="brand" href="#top" aria-label="Sam Ashenafi home"><span className="brand-mark">SA<span>.</span></span><span className="brand-name">Sam Ashenafi</span></a><nav aria-label="Main navigation">{sectionLinks.map(x=><a key={x.id} href={'#'+x.id}>{x.title}</a>)}</nav><External href={profile.github} className="nav-github">GitHub</External></div></header>;
}
function ContactActions() {
  return <div className="actions"><a className="button primary" href="#work">Explore my work <span aria-hidden="true">↘</span></a><ResumeLink className="button outline"/></div>;
}
function SignalVisual() {
  return <div className="signal-visual" aria-label="Technical focus: user support, systems, application development">
    <div className="visual-top"><span>Technical focus</span><span className="status-dot">Hands-on experience</span></div>
    <div className="visual-path"><div className="path-icon">01</div><div><strong>Understand the issue</strong><small>End-user support · issue triage</small></div></div>
    <div className="path-line"/>
    <div className="visual-path"><div className="path-icon">02</div><div><strong>Investigate the system</strong><small>Windows · identity · networking</small></div></div>
    <div className="path-line"/>
    <div className="visual-path"><div className="path-icon">03</div><div><strong>Build the solution</strong><small>Testing · documentation · code</small></div></div>
    <div className="visual-footer"><span>IT SUPPORT</span><span>SYSTEMS</span><span>DEVELOPMENT</span></div>
  </div>;
}
function Hero({design}) {
  if(design==='editorial')return <section className="hero editorial-hero" id="top"><div className="eyebrow">Sam Ashenafi <span className="dot"/> Alexandria, Virginia</div><div className="editorial-hero-grid"><div><h1>Good technology<br/>starts with <em>good support.</em></h1><p className="hero-intro">{profile.summary}</p><ContactActions/></div><div className="editorial-side"><div className="monogram" aria-hidden="true">SA<span>.</span></div><div><span className="eyebrow">Education</span><strong>{profile.education.degree}</strong><span>{profile.education.school} · 2025</span></div><div><span className="eyebrow">Career focus</span><strong>End-user support & systems</strong><span>Open to opportunities in the DC metro area</span></div></div></div></section>;
  if(design==='console')return <section className="hero console-hero" id="top"><div className="console-title"><span className="console-avatar" aria-hidden="true">SA</span><div><p className="eyebrow">Professional portfolio</p><h1>Sam Ashenafi<span>.</span></h1><p>{profile.focus}</p></div></div><p className="hero-intro">{profile.summary}</p><ContactActions/><div className="console-metrics"><div><strong>May 2025</strong><span>B.S. Computer Science</span></div><div><strong>Windows & AD</strong><span>Systems foundation</span></div><div><strong>React & Java</strong><span>Developer experience</span></div><div><strong>DC Metro</strong><span>Career location</span></div></div></section>;
  if(design==='casebook')return <section className="hero casebook-hero" id="top"><div><span className="eyebrow">Sam Ashenafi · Alexandria, VA</span><h1>Support.<br/>Solve.<br/><em>Build.</em></h1><p className="hero-intro">{profile.summary}</p><ContactActions/></div><div className="casebook-feature"><span className="eyebrow">Featured project</span><Visual project={projects[0]}/><h2>Active Directory home lab</h2><p>Practicing enterprise identity and Windows administration in a simulated environment.</p><a href="#projects" className="text-link">Explore projects <span aria-hidden="true">↗</span></a></div></section>;
  return <section className="hero signal-hero" id="top"><div className="hero-copy"><span className="eyebrow"><span className="status-dot green"/> Sam Ashenafi · Alexandria, VA</span><h1>Technical support.<br/>Systems that<br/><em>work.</em></h1><p className="hero-intro">{profile.summary}</p><ContactActions/><p className="hero-location">{profile.education.degree} · LSU · Class of 2025</p></div><SignalVisual/></section>;
}
function SectionHeading({label,title,description}){return <div className="section-heading"><p className="eyebrow">{label}</p><h2>{title}</h2>{description&&<p>{description}</p>}</div>}
function Experience({design}) {
  return <section id="work" className="section experience-section"><SectionHeading label="Experience" title="Supporting people. Solving problems." description="Practical end-user support and software development experience."/><div className="experience-list">{experience.map((e,index)=><article className="experience-card" key={e.org}><div className="experience-meta"><span className="period">{e.period}</span><span>{e.location}</span></div><div className="experience-main"><h3>{e.role}</h3><p className="organization">{e.org}</p><p>{e.summary}</p><ul className="contribution-list">{e.points.map(p=><li key={p}>{p}</li>)}</ul><Tags items={e.tags}/></div></article>)}</div></section>;
}
function Visual({project}) {
  if(project.image)return <div className={'project-visual photo-visual '+project.visual}><img loading="lazy" src={asset(project.image)} alt={project.name+' original demo video still'}/><span className="visual-caption">Demo video still</span></div>;
  if(project.visual==='directory')return <div className="project-visual diagram directory-visual" role="img" aria-label="Conceptual Active Directory lab diagram with domain controller connected to organizational units, groups and client workstation"><span className="visual-caption">Lab architecture</span><div className="diagram-node domain"><span className="node-icon">AD</span><div><strong>Domain controller</strong><small>Identity · DNS · DHCP</small></div></div><div className="diagram-line"/><div className="diagram-branches"><div className="diagram-node"><strong>Users & groups</strong><small>OUs · roles</small></div><div className="diagram-node"><strong>Workstation</strong><small>Domain joined</small></div></div></div>;
  if(project.visual==='data')return <div className="project-visual diagram data-visual" role="img" aria-label="Conceptual relational database diagram"><span className="visual-caption">Data model overview</span><div className="data-table"><strong>Children</strong><span>ChildID · ParentID</span><span>ClassID</span></div><div className="data-join">↕</div><div className="diagram-branches"><div className="data-table"><strong>Parents</strong><span>ParentID</span></div><div className="data-table"><strong>Attendance</strong><span>ChildID · date</span></div></div></div>;
  if(project.visual==='app')return <div className="project-visual diagram app-visual" role="img" aria-label="Conceptual overview of UI contributions, not a screenshot"><span className="visual-caption">Feature overview</span><div className="mock-app"><div className="mock-header">Journal interface</div><div className="mock-row"><span>Interactive inputs</span><div className="mock-pill"/></div><div className="mock-row"><span>Progress tracking</span><div className="mock-progress"><i/></div></div><div className="mock-row"><span>Responsive feedback</span><div className="mock-pill short"/></div></div></div>;
  if(project.visual==='pc')return <div className="project-visual diagram pc-visual" role="img" aria-label="Conceptual PC parts selection workflow"><span className="visual-caption">Build workflow</span><div className="part-stack"><span>CPU <b>✓</b></span><span>Graphics card <b>✓</b></span><span>Memory <b>✓</b></span><span>Estimated cost <b>Σ</b></span></div></div>;
  return <div className="project-visual diagram hop-visual" role="img" aria-label="Illustrative platformer level layout, not a screenshot"><span className="visual-caption">Level design concept</span><div className="pixel-scene"><span className="pixel-player">HOP</span><i className="platform p1"/><i className="platform p2"/><i className="platform p3"/><i className="platform p4"/><span className="pixel-goal">GOAL</span></div></div>;
}
function ProjectCard({project,expanded,onExpand,onVideo}) {
  return <article className={'project-card project-'+project.id}>
    <Visual project={project}/>
    <div className="project-body"><span className="project-type">{project.type}</span><h3>{project.name}</h3><p className="project-subtitle">{project.title}</p><p>{project.summary}</p><Tags items={project.tags}/>
      <div className="project-actions"><button type="button" aria-expanded={expanded} aria-controls={'detail-'+project.id} className="text-link" onClick={onExpand}>{expanded?'Hide details':'Project details'} <span aria-hidden="true">{expanded?'−':'+'}</span></button>{project.url&&<External href={project.url} className="text-link">{project.linkLabel}</External>}{project.video&&<button type="button" className="text-link" onClick={onVideo}>Watch demo <span aria-hidden="true">▶</span></button>}</div>
      <div className="project-detail" id={'detail-'+project.id} hidden={!expanded}><h4>My contributions</h4><ul className="contribution-list">{project.contributions.map(x=><li key={x}>{x}</li>)}</ul><p className="evidence">{project.evidence}</p></div>
    </div>
  </article>;
}
function Projects({design}) {
  const [filter,setFilter]=useState('all'); const [expanded,setExpanded]=useState({}); const [video,setVideo]=useState(null);
  useEffect(()=>{if(!video)return;const handler=(e)=>{if(e.key==='Escape')setVideo(null)};window.addEventListener('keydown',handler);return()=>window.removeEventListener('keydown',handler)},[video]);
  const visible=projects.filter(p=>filter==='all'||p.category===filter);
  return <section id="projects" className="section projects-section"><SectionHeading label="Selected projects" title="Builds with a purpose." description="Hands-on infrastructure, software, and creative development. Each project explains what I contributed."/><div className="project-toolbar"><div className="filter-list" role="group" aria-label="Filter projects">{filters.map(x=><button type="button" key={x.id} className={filter===x.id?'filter active':'filter'} aria-pressed={filter===x.id} onClick={()=>setFilter(x.id)}>{x.title}</button>)}</div><span className="project-count" aria-live="polite">{visible.length} {visible.length===1?'project':'projects'}</span></div><div className="project-grid">{visible.map(p=><ProjectCard key={p.id} project={p} expanded={!!expanded[p.id]} onExpand={()=>setExpanded(old=>({...old,[p.id]:!old[p.id]}))} onVideo={()=>setVideo(p)}/>)}</div>
  {video&&<div className="modal-backdrop" onClick={()=>setVideo(null)}><section role="dialog" aria-modal="true" aria-label={video.name+' demo'} className="video-modal" onClick={e=>e.stopPropagation()}><div><h3>{video.name} demo</h3><button type="button" className="button outline" onClick={()=>setVideo(null)} autoFocus>Close ×</button></div><video controls autoPlay playsInline src={asset(video.video)} poster={asset(video.image)}>Video playback not supported.</video></section></div>}</section>;
}
function Skills(){return <section id="skills" className="section skills-section"><SectionHeading label="Technical skills" title="From the endpoint to the application." description="Tools and technologies I have used in work, coursework, and hands-on practice."/><div className="skills-grid">{skills.map(s=><article key={s.label} className="skill-card"><h3>{s.label}</h3><Tags items={s.items}/></article>)}</div><div className="study-note"><strong>Currently developing</strong><span>Security+ studies and a new documented Active Directory lab are planned next steps, not completed certifications or projects.</span></div></section>}
function ResumeSection(){return <section id="resume" className="section resume-section"><SectionHeading label="Education & résumé" title="A foundation in computer science."/><div className="resume-panel"><div><p className="eyebrow">{profile.education.period}</p><h3>{profile.education.school}</h3><p>{profile.education.degree} · {profile.education.location}</p><p>Coursework includes database management, data structures, algorithms, computer architecture, and systems programming.</p></div><div className="resume-action"><ResumeLink/><a className="text-link" href={asset('Sam-Ashenafi-Public-Resume.pdf')} target="_blank" rel="noopener noreferrer">View PDF <span aria-hidden="true">↗</span></a></div></div></section>}
function Contact(){const [copied,setCopied]=useState(false);return <section className="section contact-section" id="contact"><div><p className="eyebrow">Contact</p><h2>Let’s work together.</h2><p>Interested in entry-level IT support, systems, IAM, or development roles in the DC metro area.</p></div><div className="contact-actions"><a className="button primary" href={'mailto:'+profile.email}>Email Sam <span aria-hidden="true">↗</span></a><button className="button outline" type="button" onClick={async()=>{try{await navigator.clipboard.writeText(profile.email);setCopied(true)}catch{setCopied(false)}}}>{copied?'Copied':'Copy email'}</button><External href={profile.github} className="text-link">GitHub</External><span className="email-address">{profile.email}</span><span className="sr-only" role="status">{copied?'Email address copied':''}</span></div></section>}
function Footer(){return <footer className="footer"><span>© {new Date().getFullYear()} Sam Ashenafi</span><a href="#top">Back to top ↑</a></footer>}
function Sidebar(){return <aside className="console-sidebar"><a href="#top" className="brand"><span className="brand-mark">SA<span>.</span></span><span>Sam Ashenafi</span></a><p className="eyebrow">Portfolio navigation</p><nav aria-label="Main navigation">{[{id:'top',title:'Overview'},...sectionLinks,{id:'contact',title:'Contact'}].map(x=><a href={'#'+x.id} key={x.id}><span className="side-mark" aria-hidden="true">▸</span>{x.title}</a>)}</nav><div className="sidebar-bottom"><span>{profile.location}</span><External href={profile.github} className="text-link">GitHub</External><ResumeLink className="button outline"/></div></aside>}
function ReviewBar({design,setDesign}){return <aside className="review-bar" aria-label="Private design preview"><div><strong>Portfolio design review</strong><small>Select any complete layout. This preview is separate from the public portfolio.</small></div><div className="review-options" role="group" aria-label="Choose portfolio design">{designs.map(d=><button type="button" className={design===d.id?'review-active':''} key={d.id} aria-pressed={design===d.id} onClick={()=>setDesign(d.id)} title={d.description}>{d.name}{d.id==='signal'?' · Recommended':''}</button>)}</div></aside>}
function App() {
  const params = new URLSearchParams(typeof window==='undefined'?'':window.location.search);
  const review = window.__PORTFOLIO_REVIEW__===true || (process.env.NODE_ENV !== 'production' && params.get('review')==='1');
  const initial = review&&designs.some(d=>d.id===params.get('design'))?params.get('design'):'signal';
  const [design,setDesign]=useState(initial);
  useEffect(()=>{document.title='Sam Ashenafi | IT Support & Systems';},[]);
  useEffect(()=>{
    // Preserve incoming legacy paths from the earlier portfolio routing without hard-navigation.
    if (window.location.pathname.endsWith('/projects')) document.getElementById('projects')?.scrollIntoView();
    if (window.location.pathname.endsWith('/resume')) document.getElementById('resume')?.scrollIntoView();
  },[]);
  const updateDesign=id=>{setDesign(id);window.scrollTo({top:0,behavior:'auto'})};
  return <div className={'portfolio design-'+design+(review?' review-mode':'')}><a className="skip-link" href="#main">Skip to content</a>{review&&<ReviewBar design={design} setDesign={updateDesign}/>}
  {design==='console'?<Sidebar/>:<Nav design={design}/>}
  <main id="main" className="page-content">
    <Hero design={design}/>
    {design==='editorial'?<><Experience design={design}/><Skills/><Projects design={design}/></>:design==='casebook'?<><Projects design={design}/><Experience design={design}/><Skills/></>:design==='console'?<><Skills/><Experience design={design}/><Projects design={design}/></>:<><Experience design={design}/><Projects design={design}/><Skills/></>}
    <ResumeSection/><Contact/><Footer/>
  </main></div>;
}
export default App;
