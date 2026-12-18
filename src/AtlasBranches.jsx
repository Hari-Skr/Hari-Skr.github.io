import {useState} from 'react'
import {BookOpen, Code2, BrainCircuit, Award, Users, MessagesSquare, Rocket, Workflow, CalendarDays, Bot, Layers, Github, Linkedin, Mail, Copy, Check, ArrowRight, ArrowLeft, Orbit, UserRound, GraduationCap, Trophy, Puzzle, Clapperboard, Telescope, MoonStar, Star} from 'lucide-react'
import {profile,education,projects,experience,certifications} from './data/portfolio'

import {identity,handshake,interests,projectNotes,roleNotes,sections} from './data/atlasCopy'

function Knight({size}){
 return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
  <path d="M6 19c0-4 6-5 6-10l-5 4-4-2 2-4 4-3V1l4 2c6 1 7 8 6 16Z"/>
  <path d="M5 19h15v3H5zM9 7h.2M15 6q3 4 2 9"/>
 </svg>
}
const hobbyIcons={knight:Knight,puzzle:Puzzle,film:Clapperboard,science:Telescope,moon:MoonStar}

const branches={
 9:interests.map(item=>({...item,icon:hobbyIcons[item.icon]??Star})),
 1:[
  {label:'Degree',icon:GraduationCap,title:education.degree,meta:education.period},
  {label:'Specialization',icon:BrainCircuit,title:education.specialization},
  {label:'Silver medal',icon:Trophy,title:'Silver medal',detail:'I finished second in my program.',meta:'Academic excellence'}
 ],
 3:experience.map(job=>({label:job.role,title:job.company,logo:job.logo.src,meta:job.period,detail:roleNotes[job.role]??job.summary,url:job.website})),
 4:projects.map((project,i)=>({label:project.title,icon:[Layers,CalendarDays,Workflow,Bot,Rocket][i],title:project.type,detail:project.summary,...projectNotes[project.title],meta:project.period,stack:project.stack})),
 5:certifications.map(cert=>({label:cert.focus,icon:Award,title:cert.title,meta:cert.issuer,url:cert.href})),
 6:[
  {label:'Email',icon:Mail,title:profile.email,url:'mailto:'+profile.email},
  {label:'GitHub',icon:Github,title:'GitHub',url:profile.github},
  {label:'LinkedIn',icon:Linkedin,title:'LinkedIn',url:profile.linkedin},
  {label:'Chess.com',icon:Knight,url:identity.chess}
 ],
 7:[
  {label:'Class 10',icon:BookOpen,title:'95.6%',meta:'CBSE · 2019',detail:'I earned an A+ in every subject.'},
  {label:'Class 12',icon:Code2,title:'93.5%',meta:'Computer Science stream',detail:'Computer science was my strongest subject.'}
 ],
 8:[
  {label:'Mentoring',icon:MessagesSquare,title:'Student mentor',detail:'I mentored students across campuses. I learned to try a different explanation when the first one didn’t click.'},
  {label:'Advisory work',icon:Users,title:'Student advisory team',meta:'2023–2025',detail:'I served on the advisory team for the intercampus AI group.'}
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
 return <button onClick={copy}>{copied?<Check size={17}/>:<Copy size={17}/>}{copied?'Copied':profile.email}</button>
}

const packets=handshake.map(([code,line],i)=>[code,line,i===1?ArrowLeft:ArrowRight])

function Contact({interact}){
 return <div className="branch-view contact-view" onFocus={interact}>
  <h2>{sections[6].title}</h2>
  <small>I’m based in {profile.location}.</small>
  <div className="exchange">
   <div className="end-point"><UserRound/><strong>You</strong></div>
   <div className="wire-line" aria-hidden="true">
    {packets.map(([code,label,Arrow],i)=>
     <div key={code} className="packet" style={{'--delay':i*4+'s','--direction':i===1?-1:1}}>
      <span><b>{code}<Arrow size={16}/></b>{label}</span>
     </div>)}
   </div>
   <div className="end-point"><Orbit/><strong>Hari</strong></div>
   <div className="handshake-transcript">
    {packets.map(([code,line],i)=><span key={code}>{i===1?'Hari':'You'} · {line}</span>)}
   </div>
  </div>
  <div className="contact-actions">
   {branches[6].map(({label,url,icon:Icon})=><a key={label} href={url}><Icon size={26}/>{label}</a>)}
  </div>
  <CopyEmail/>
 </div>
}

function SilverMedal(){
 return <svg className="silver-medal" viewBox="0 0 100 118" aria-hidden="true">
  <defs>
   <linearGradient id="silver-rim" x2="1" y2="1">
    <stop stopColor="#8292a7"/><stop offset=".28" stopColor="#fff"/>
    <stop offset=".55" stopColor="#a4b2c7"/><stop offset=".82" stopColor="#f7fbff"/>
    <stop offset="1" stopColor="#798ba3"/>
   </linearGradient>
   <linearGradient id="silver-face" x2=".4" y2="1">
    <stop stopColor="#fff"/><stop offset="1" stopColor="#afc0d5"/>
   </linearGradient>
  </defs>
  <path fill="#7374b8" d="M52 49 72 3H96L67 60Z"/>
  <path fill="#a2a4f6" d="M4 3H32L59 53 37 60Z"/>
  <path fill="none" stroke="#e0e7ff" strokeWidth="4" d="M14 3 39 48 M84 3 63 46"/>
  <rect x="39" y="31" width="22" height="13" rx="5" stroke="url(#silver-rim)" strokeWidth="4" fill="none"/>
  <circle cx="50" cy="76" r="40" fill="#76879e"/>
  <circle cx="50" cy="74" r="40" fill="url(#silver-rim)"/>
  <circle cx="50" cy="74" r="34" stroke="#7d8ca1" strokeWidth="1.5" fill="url(#silver-face)"/>
  <circle cx="50" cy="74" r="30" fill="none" stroke="#71849a" strokeDasharray="1 3"/>
  <path d="M50 52 53 59 61 60 55 65 56 73 50 69 44 73 45 65 39 60 47 59Z" fill="#53657e"/>
  <text x="50" y="94" textAnchor="middle" fontSize="24" fontWeight="800" fill="#405067">II</text>
 </svg>
}

function LearningPath({id,interact}){
 const steps=branches[id]
 const [active,select]=useState(0)
 const item=steps[active]
 const stages=id===7?['Secondary','Senior secondary']:['Qualification','Field of study','Academic distinction']
 return <div className="pipeline">
  <div className="stages">
   {steps.map(({label,icon:Icon},i)=>{
    function choose(){interact();select(i)}
    return <button key={label} aria-pressed={active===i} onFocus={choose} onClick={choose}
     onPointerEnter={e=>{if(e.pointerType==='mouse')choose()}}>
     <small>{stages[i]}</small>
     <span className={Icon===Trophy?'medal-node':''}>
      <Icon size={38} strokeWidth={1.6}/>
      {Icon===Trophy&&i===active&&<SilverMedal/>}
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
 const list=branches[id]
 const [active,select]=useState(id===3?list.length-1:0)
 const offset=id===9?Math.floor(active/5)*5:0
 const items=id===9?list.slice(offset,offset+5):list
 const item=list[active]
 const width=Math.min(540,(items.length-1)*180)
 const coords=items.map((_,i)=>{
  const t=items.length===1?0:i/(items.length-1)-.5
  return [320+width*t,id===9?148:140+Math.abs(t)*88]
 })
 return <div className={'branch-view group-'+id}>
  <h2>{name}</h2><small>{caption}</small>
  <svg className="stems" viewBox="0 0 640 520" aria-hidden="true">
   {coords.map(([x,y],i)=><path key={i} className={active===offset+i?'selected':''} d={`M320 296 C320 266 ${x} ${id===9?260:290} ${x} ${id===9?236:y}`}/>)}
   <circle cx="320" cy="296" r="5" fill="currentColor"/>
  </svg>
  {items.map(({label,icon:Icon,logo},i)=>{
   const [left,top]=coords[i]
   function choose(){interact();select(offset+i)}

   return <button key={offset+i} className="leaf" aria-pressed={offset+i===active} data-active={offset+i===active} style={{left,top}}
    onPointerEnter={e=>{if(e.pointerType==='mouse')choose()}} onFocus={choose} onClick={choose}>
    <span>{logo?<img src={logo} alt=""/>:<Icon size={27}/>}</span><b>{label}</b>
   </button>
  })}
  <div className="reading" aria-live="polite">

    {item.meta&&<small>{item.meta}</small>}<h3>{item.title}</h3>
    {item.detail&&<p>{item.detail}</p>}
    {item.stack&&<small>{item.stack.join('  ·  ')}</small>}
    {item.url&&<a href={item.url}>{item.linkLabel??(id===5?'View certificate':'Company website')} ↗</a>}

  </div>
  {id===9&&list.length>5&&<div className="hobby-pages">
   <button disabled={!offset} aria-label="Previous interests" onClick={()=>select(offset-5)}><ArrowLeft/></button>
   {offset/5+1} / {Math.ceil(list.length/5)}
   <button disabled={offset+5>=list.length} aria-label="More interests" onClick={()=>select(offset+5)}><ArrowRight/></button>
  </div>}
 </div>
}
