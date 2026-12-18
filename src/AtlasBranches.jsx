import {useState} from 'react'
import {BookOpen, Code2, BrainCircuit, Award, School, Users, MessagesSquare, Rocket, Workflow, CalendarDays, Bot, Layers, Github, Linkedin, Mail, FileText, Copy, Check, BriefcaseBusiness, ArrowDown} from 'lucide-react'
import {profile,education,projects,experience,certifications,skillGroups} from './data/portfolio'

import {projectNotes,roleNotes,sections} from './data/atlasCopy'

const branches={
 1:[
  {label:'Degree',icon:School,title:education.degree,meta:education.period},
  {label:'Specialization',icon:BrainCircuit,title:education.specialization},
  {label:'Recognition',icon:Award,title:'Silver medal',detail:'Ranked second in the program.',meta:'Academic excellence'}
 ],
 3:experience.map(job=>({label:job.role,title:job.company,logo:job.logo.src,meta:job.period,detail:roleNotes[job.role]??job.summary,url:job.website})),
 4:projects.map((project,i)=>({label:project.title,icon:[Layers,CalendarDays,Workflow,Bot,Rocket][i],title:project.type,detail:project.summary,...projectNotes[project.title],meta:project.period,stack:project.stack})),
 5:certifications.map(cert=>({label:cert.focus,icon:Award,title:cert.title,meta:cert.issuer,url:cert.href})),
 6:[
  {label:'Email',icon:Mail,title:profile.email,url:'mailto:'+profile.email},
  {label:'GitHub',icon:Github,title:'GitHub',url:profile.github},
  {label:'LinkedIn',icon:Linkedin,title:'LinkedIn',url:profile.linkedin},
  {label:'Résumé',icon:FileText,title:'Résumé',url:profile.resume}
 ],
 7:[
  {label:'Class 10',icon:BookOpen,title:'95.6%',meta:'CBSE · 2019',detail:'A+ in every subject.'},
  {label:'Class 12',icon:Code2,title:'93.5%',meta:'Computer Science stream',detail:'Computer science was my strongest subject.'}
 ],
 8:[
  {label:'Mentoring',icon:MessagesSquare,title:'Student mentor',detail:'Mentoring students across campuses taught me to explain the same concept in different ways.'},
  {label:'Advisory work',icon:Users,title:'Student advisory team',meta:'2023–2025'}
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

function Contact(){
 return <div className="branch-view contact-view">
  <h2>{sections[6].title}</h2>
  <small>{profile.location}</small>
  <div className="handshake">
   <strong>You</strong>
   <div className="channel">
    <span><b>SYN</b> Request →</span>
    <span><b>SYN–ACK</b> ← Acknowledgment</span>
    <span><b>ACK</b> Confirmation →</span>
   </div>
   <strong>HS</strong>
  </div>
  <div className="contact-actions">
   {branches[6].map(({label,url,icon:Icon})=><a key={label} href={url}><Icon size={20}/>{label}</a>)}
  </div>
  <CopyEmail/>
 </div>
}

function LearningPath({id,interact}){
 const steps=branches[id]
 const [active,select]=useState(0)
 const item=steps[active]
 const stages=id===7?['Secondary','Senior secondary']:['Program','Field','Distinction']
 return <div className="pipeline">
  <div className="stages">
   {steps.map(({label,icon:Icon},i)=>{
    function choose(){interact();select(i)}
    return <button key={label} aria-pressed={active===i} onFocus={choose} onClick={choose}
     onPointerEnter={e=>{if(e.pointerType==='mouse')choose()}}>
     <small>{stages[i]}</small><span><Icon size={32}/></span><b>{label}</b>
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
 if(id===6)return <Contact/>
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
  const t=i/(items.length-1)-.5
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

   return <button key={i} className="leaf" aria-pressed={i===active} data-active={i===active} style={{left,top}}
    onPointerEnter={e=>{if(e.pointerType==='mouse')choose()}} onFocus={choose} onClick={choose}>
    <span>{logo?<img src={logo} alt=""/>:<Icon size={27}/>}</span><b>{label}</b>
   </button>
  })}
  <div className="reading" aria-live="polite">

    {item.meta&&<small>{item.meta}</small>}<h3>{item.title}</h3>
    {item.detail&&<p>{item.detail}</p>}
    {item.stack&&<small>{item.stack.join('  ·  ')}</small>}
    {item.url&&<a href={item.url}>{id===5?'View certificate':'Company website'} ↗</a>}

  </div>
 </div>
}

const layers=[
 [['Core CS','Algorithms · Concurrency · Networks'],['System design','Architecture · Reliability · Scalability'],['AI / ML','Context enrichment · Evaluation · Optimization']],
 [['Languages','Python · TypeScript · Go · C++'],['Frameworks','React · FastAPI · Django · Elysia · Express'],['Data',skillGroups[1].skills.join(' · ')],['ML tools',skillGroups[2].skills.slice(0,4).join(' · ')]]
]
const position=(k,i)=>[86+468*i/(layers[k].length-1),k?275:100]
function Signal({d,lit,delay}){
 return <g className={lit?'energized':''}>
  <path d={d}/>
  <circle r={lit?4:2.5}>
   <animateMotion dur={lit?'1.12s':'2.6s'} begin={-delay+'s'} path={d} repeatCount="indefinite"/>
  </circle>
 </g>
}
export function Skills({go,interact}){
 const [selected,pick]=useState(null)
 return <div className="branch-view neurons">
  <h2>{sections[2].title}</h2><small>Fundamentals</small>
  <svg className="stems" viewBox="0 0 640 520" aria-hidden="true">
   {layers.map((row,k)=>row.map(([label],i)=>{
    const [x,y]=position(k,i)
    return (k?[null]:layers[1]).map((_,j)=>{
     const [u,v]=k?[320,412]:position(1,j)
     const lit=selected&&(k?selected[0]===0||selected[1]===i:selected[0]===0?selected[1]===i:selected[1]===j)
     return <Signal key={label+j} lit={lit} delay={i*.31+j*.18} d={`M${x} ${y} C${x} ${y+92} ${u} ${v-92} ${u} ${v}`}/>
    })
   }))}
  </svg>
  <small className="tools-title">Languages & tools</small>
  {layers.map((row,k)=>row.map(([label],i)=>{
   const [left,top]=position(k,i)
   function choose(){interact();pick([k,i])}
   return <button className={'neuron row-'+k} key={label} style={{left,top}}
    aria-pressed={selected?.[0]===k&&selected[1]===i}
    onPointerEnter={e=>{if(e.pointerType==='mouse')choose()}} onFocus={choose} onClick={choose}>{label}</button>
  }))}
  <button className="applied" onClick={()=>go(3)}><BriefcaseBusiness size={20}/> Professional experience <ArrowDown size={18}/></button>
  <output>{selected?layers[selected[0]][selected[1]][1]:'Select a skill to see related tools and concepts.'}</output>
 </div>
}
