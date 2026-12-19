import ui from './content/atlas/AtlasBranches.json'
import skills from './content/atlas/AtlasSkills.json'
import {useState} from 'react'
import {BookOpen, Code2, BrainCircuit, Award, Users, MessagesSquare, Rocket, Workflow, CalendarDays, Bot, Layers, Github, Linkedin, Mail, Copy, Check, ArrowRight, ArrowLeft, Orbit, UserRound, GraduationCap, Trophy} from 'lucide-react'
import {profile,education,projects,experience,certifications} from './data/portfolio'

import {handshake,projectNotes,roleNotes,sections} from './data/atlasCopy'

const branches={
 1:[
  {label:ui.degree,icon:GraduationCap,title:education.degree,meta:education.period},
  {label:ui.specialization,icon:BrainCircuit,title:education.specialization},
  {label:ui.medal,icon:Trophy,title:ui.medal,detail:ui.medalDetail,meta:ui.medalMeta}
 ],
 3:experience.map(job=>({label:job.role,title:job.company,logo:job.logo.src,meta:job.period,detail:roleNotes[job.id]??job.summary,url:job.website})),
 4:projects.map((project,i)=>({label:project.title,icon:[Layers,CalendarDays,Workflow,Bot,Rocket][i],title:project.type,detail:project.summary,...projectNotes[project.id],meta:project.period,stack:project.stack})),
 5:certifications.map(cert=>({label:cert.focus,icon:Award,title:cert.title,meta:cert.issuer,url:cert.href})),
 6:[
  {label:ui.email,icon:Mail,title:profile.email,url:'mailto:'+profile.email},
  {label:ui.github,icon:Github,title:ui.github,url:profile.github},
  {label:ui.linkedin,icon:Linkedin,title:ui.linkedin,url:profile.linkedin},
 ],
 7:[
  {label:ui.secondary,icon:BookOpen,title:ui.secondaryScore,meta:ui.secondaryMeta,detail:ui.secondaryDetail},
  {label:ui.senior,icon:Code2,title:ui.seniorScore,meta:ui.seniorMeta,detail:ui.seniorDetail}
 ],
 8:[
  {label:ui.mentoring,icon:MessagesSquare,title:ui.mentorTitle,detail:ui.mentorDetail},
  {label:ui.advisory,icon:Users,title:ui.advisoryTitle,meta:ui.advisoryPeriod,detail:ui.advisoryDetail}
 ]
}
function CopyEmail(){
 const [copied,set]=useState(false)
 async function copy(){
  try{
   await navigator.clipboard.writeText(profile.email)
   set(true)
   setTimeout(()=>set(false),2200)
  }catch{window.location.href='mailto:'+profile.email}
 }
 return <button onClick={copy}>{copied?<Check size={17}/>:<Copy size={17}/>}{copied?ui.copied:profile.email}</button>
}

const packets=handshake.map(([code,line],i)=>[code,line,i===1?ArrowLeft:ArrowRight])

function Contact({interact}){
 return <div className="branch-view contact-view" onFocus={interact}>
  <h2>{sections[6].title}</h2>
  <small>{ui.locationPrefix} {profile.location}.</small>
  <div className="exchange">
   <div className="end-point"><UserRound/><strong>{ui.visitor}</strong></div>
   <div className="wire-line" aria-hidden="true">
    {packets.map(([code,label,Arrow],i)=>
     <div key={code} className="packet" style={{'--delay':i*4+'s','--direction':i===1?-1:1}}>
      <span><b>{code}<Arrow size={16}/></b>{label}</span>
     </div>)}
   </div>
   <div className="end-point"><Orbit/><strong>{ui.owner}</strong></div>
   <div className="handshake-transcript">
    {packets.map(([code,line],i)=><span key={code}>{i===1?ui.owner:ui.visitor} · {line}</span>)}
   </div>
  </div>
  <div className="contact-actions">
   {branches[6].map(({label,url,icon:Icon})=><a key={label} href={url}><Icon size={26}/>{label}</a>)}
  </div>
  <CopyEmail/>
 </div>
}

function SilverMedal(){
 return <svg className="silver-medal" viewBox="0 0 100 100" aria-hidden="true">
  <defs>
   <linearGradient id="silver-rim" x2="1" y2="1">
    <stop stopColor="#8292a7"/><stop offset=".28" stopColor="#fff"/>
    <stop offset=".55" stopColor="#a4b2c7"/><stop offset=".82" stopColor="#f7fbff"/>
    <stop offset="1" stopColor="#798ba3"/>
   </linearGradient>
   <linearGradient id="silver-face" x2=".45" y2="1">
    <stop stopColor="#f6fbff"/><stop offset=".52" stopColor="#c5d2e2"/>
    <stop offset="1" stopColor="#9aacc3"/>
   </linearGradient>
   <linearGradient id="silver-glint">
    <stop stopColor="#fff" stopOpacity="0"/>
    <stop offset=".5" stopColor="#fff" stopOpacity=".92"/>
    <stop offset="1" stopColor="#fff" stopOpacity="0"/>
   </linearGradient>
   <clipPath id="medal-edge"><circle cx="50" cy="50" r="50"/></clipPath>
  </defs>
  <circle cx="50" cy="50" r="50" fill="url(#silver-rim)"/>
  <circle cx="50" cy="50" r="44" stroke="#75869d" strokeWidth="1.5" fill="url(#silver-face)"/>
  <circle cx="50" cy="50" r="39" fill="none" stroke="#71849a" strokeWidth="2" strokeDasharray="1 4"/>
  <path d="M50 18 54 28 65 29 57 37 59 48 50 42 41 48 43 37 35 29 46 28Z" fill="#53657e"/>
  <text x="50" y="76" textAnchor="middle" fontSize="32" fontWeight="800" fill="#354963">{ui.rank}</text>
  <g clipPath="url(#medal-edge)">
   <g className="medal-shine">
    <rect x="50" y="-10" width="37" height="120" transform="skewX(-20)" fill="url(#silver-glint)"/>
   </g>
  </g>
 </svg>
}

function LearningPath({id,interact}){
 const steps=branches[id]
 const [active,select]=useState(0)
 const item=steps[active]
 const stages=id===7?[ui.secondaryStage,ui.seniorStage]:[ui.qualification,ui.field,ui.distinction]
 return <div className="pipeline">
  <div className="stages">
   {steps.map(({label,icon:Icon},i)=>{
    function choose(){interact();select(i)}
    return <button key={label} aria-pressed={active===i} onFocus={choose} onClick={choose}
     onPointerEnter={e=>{if(e.pointerType==='mouse')choose()}}>
     <small>{stages[i]}</small>
     <span className={Icon===Trophy?'medal-node':''}>
      <Icon size={38} strokeWidth={1.6}/>
      {Icon===Trophy&&<SilverMedal/>}
     </span><b>{label}</b>
    </button>
   })}
  </div>
  <div className="reading" aria-live="polite">
   {item.meta&&<small>{item.meta}</small>}<h3>{item.title}</h3>{item.detail&&<p>{item.detail}</p>}
  </div>
 </div>
}

export function Branch(props){
 const {id,name,caption,interact}=props
 if(id===6)return <Contact interact={interact}/>
 if(id===1||id===7)return <div className="branch-view learning">
  <h2>{name}</h2><small>{caption}</small><LearningPath id={id} interact={interact}/>
 </div>
 return <Collection {...props}/>
}

function Collection({id,name,caption,interact}){
 const items=branches[id]
 const [active,select]=useState(id===3?items.length-1:0)
 const item=items[active]
 const width=Math.min(540,(items.length-1)*180)
 const coords=items.map((_,i)=>{
  const t=items.length===1?0:i/(items.length-1)-.5
  return [320+width*t,140+Math.abs(t)*88]
 })
 return <div className={'branch-view group-'+id}>
  <h2>{name}</h2><small>{caption}</small>
  <svg className="stems" viewBox="0 0 640 520" aria-hidden="true">
   {coords.map(([x,y],i)=><path key={i} className={active===i?'selected':''} d={`M320 296 C320 266 ${x} 290 ${x} ${y}`}/>)}
   <circle cx="320" cy="296" r="5" fill="currentColor"/>
  </svg>
  {items.map(({label,icon:Icon,logo},i)=>{
   const [left,top]=coords[i]
   function choose(){interact();select(i)}

   return <button key={i} className="leaf" aria-pressed={i===active} data-active={i===active}
    style={{left,top,...(id===4?{'--label-offset':(185-top)+'px'}:{})}}
    onPointerEnter={e=>{if(e.pointerType==='mouse')choose()}} onFocus={choose} onClick={choose}>
    <span>{logo?<img src={logo} alt=""/>:<Icon size={27}/>}</span><b>{label}</b>
   </button>
  })}
  <div className="reading" aria-live="polite">

    {item.meta&&<small>{item.meta}</small>}<h3>{item.title}</h3>
    {item.detail&&<p>{item.detail}</p>}
    {item.stack?.length>0&&<ul className="project-stack" aria-label={skills.tools}>
     {item.stack.map(tool=><li key={tool}>{tool}</li>)}
    </ul>}
    {item.url&&<a href={item.url}>{item.linkLabel??(id===5?ui.certificate:ui.website)} ↗</a>}

  </div>
 </div>
}
