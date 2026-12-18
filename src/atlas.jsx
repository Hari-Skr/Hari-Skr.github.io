import {useEffect,useState,useRef,useLayoutEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {Orbit, GraduationCap,Network,BriefcaseBusiness,Layers, Award, Send, ArrowUpRight, ArrowLeft,ArrowRight, Github, Linkedin, Mail, Play, Pause, X, Users, BookOpen, Cpu, Sun, Moon, MoonStar} from 'lucide-react'
import {profile as p} from './data/portfolio'
import {identity,sections} from './data/atlasCopy'
import AtlasLandscape from './AtlasLandscape'
import AtlasNodeShape from './AtlasNodeShape'
import Skills from './AtlasSkills'
import {Branch} from './AtlasBranches'
import './atlas.css'
import './atlasDetails.css'

// Keep typing updates local so the SVG graph stays untouched.
const lines=identity.work
function MoonDoodle(){
 return <svg className="moon-doodle" viewBox="0 0 74 62" aria-hidden="true"
  fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.6">
  <path className="crescent" d="M32 7C16 8 6 20 8 35C10 48 22 57 35 55C46 54 54 46 56 36C44 43 30 37 27 25C25 18 27 12 32 7Z"/>
  <path d="M14 33Q15 40 21 44" strokeWidth="1.8"/>
  <path className="twinkle" d="M46 7Q47 17 56 18Q47 19 46 29Q45 19 36 18Q45 17 46 7Z"/>
  <path className="twinkle" d="M63 22Q63 28 69 29Q63 30 63 36Q62 30 57 29Q62 28 63 22Z"/>
  <circle cx="61" cy="10" r="1.6" fill="currentColor" stroke="none"/>
 </svg>
}

function Greeting({compact=false,onOffDuty,onContact}){
 const [step,setStep]=useState(0)
 const [count,setCount]=useState(lines[0].length)
 const [erasing,erase]=useState(false)
 const line=lines[step]
 useEffect(()=>{
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const hold=!erasing&&count===line.length
  const timer=setTimeout(()=>{
   if(hold)erase(true)
   else if(erasing&&count===1){
    setStep(i=>(i+1)%lines.length)
    erase(false)
   }else setCount(n=>n+(erasing?-1:1))
  },hold?3500:erasing?32:68)
  return ()=>clearTimeout(timer)
 },[count,erasing,line])
 return <div className={compact?"atlas-greeting compact":"atlas-greeting"}>
  <strong><span>{identity.greeting} </span>{p.name}</strong>
  <span className="intro-role">{identity.role}</span>
  <div className="intro-copy">
   <span className="intro-line" aria-hidden="true">{line.slice(0,count)}</span>
   <span className="intro-summary">{identity.work.join(' ')}</span>
  </div>
  {!compact&&<div className="intro-map"><span>{identity.aside}</span>
   <svg viewBox="0 0 240 105" aria-hidden="true">
    <path d="M6 32C42 90 126 94 132 52C137 18 79 39 111 73Q151 112 230 23M195 29L230 23L226 58"/>
   </svg>
  </div>}
  {!compact&&<ContactLinks onOpen={onContact}/>}
  <button className="off-duty-link" onClick={onOffDuty}>
   {compact?<MoonStar aria-hidden="true"/>:<MoonDoodle/>}
   <span>{identity.offDuty}
    {!compact&&<svg className="ink-stroke" viewBox="0 0 220 12" aria-hidden="true">
     <path d="M3 9Q95 -3 216 6Q182 5 144 10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>}
   </span>
   <ArrowUpRight aria-hidden="true"/>
  </button>
 </div>
}

function ContactActions({onOpen,compact=false}){
 return <div className="contact-buttons">
  <button onClick={onOpen}>{compact?'Contact':'Get in touch'} <ArrowRight aria-hidden="true"/></button>
  <a className="resume-link" href={p.resume}>Résumé <ArrowUpRight aria-hidden="true"/></a>
 </div>
}

function ContactLinks({onOpen}){
 return <section className="intro-contact" aria-label="Contact">
  <ContactActions onOpen={onOpen}/>
  <div className="social-links">
   <a href={'mailto:'+p.email}><Mail/> Email</a>
   <a href={p.linkedin}><Linkedin/> LinkedIn</a>
   <a href={p.github}><Github/> GitHub</a>
  </div>
 </section>
}

const nodes=[
 [0,0,Cpu,'#97e2d6'],
 [-952,0,GraduationCap,'#b5bafa'],
 [-690,620,Network,'#89ddcc'],
 [0,661,BriefcaseBusiness,'#ff9589'],
 [690,620,Layers,'#7dcaff'],
 [690,-636,Award,'#f7ce69'],
 [-2000,720,Send,'#96dfd4'],
 [-690,-636,BookOpen,'#a4c4f0'],
 [952,0,Users,'#e1b2ce'],
 [0,-723,MoonStar,'#c5b4fc']
].map((geometry,i)=>[sections[i].label,...geometry])
const titles=sections.map(section=>section.title)
const captions=sections.map(section=>section.hint)
const tour=[0,7,1,2,5,8,4,3]
// Relationships describe meaning. Only Profile spokes supply geometry.
const relationships=[[7,1],[1,2],[1,3],[1,5],[1,8],[2,3],[5,3],[8,3],[2,4],[1,4],[5,4],[4,3]]
const handles={
 9:[0,-198,0,-506],7:[-225,-164,-394,-504],
 1:[-360,-70,-570,-70],2:[-347,192,-430,540],
 3:[0,240,0,478],4:[347,192,430,540],
 5:[225,-164,394,-504],8:[360,-70,570,-70],
}
const spokes=Object.keys(handles).map(Number)
function spoke(i,inward=false){
 const [,x,y]=nodes[i]
 const [ax,ay,bx,by]=handles[i]
 return inward?`M${x} ${y} C${bx} ${by} ${ax} ${ay} 0 0`
  :`M0 0 C${ax} ${ay} ${bx} ${by} ${x} ${y}`
}
// Paired cortical folds built from connected synapses, with a medial gap.
const folds=[
 [[51,-726],[119,-917],[280,-998],[490,-978],[659,-905],[825,-803],[971,-697],[1090,-546],[1140,-407],[1230,-245],[1211,-96],[1260,58],[1218,214],[1135,330],[1110,481],[989,608],[919,731],[758,823],[627,949],[430,1012],[252,987],[105,890],[56,742]],
 [[51,-726],[91,-548],[65,-358],[124,-214],[60,-59],[95,126],[49,289],[92,456],[56,742]],
 [[490,-978],[522,-867],[408,-750],[283,-697],[247,-528],[91,-548]],
 [[825,-803],[689,-666],[568,-605],[509,-431],[306,-352],[124,-214]],
 [[1140,-407],[970,-466],[833,-370],[656,-371],[568,-605]],
 [[1211,-96],[1070,-208],[909,-190],[794,-273],[656,-174],[509,-226],[306,-352]],
 [[1260,58],[1100,139],[917,113],[758,203],[573,124],[408,154],[295,12],[124,-214]],
 [[1135,330],[958,266],[828,363],[668,316],[575,459],[408,391],[285,466],[92,456]],
 [[989,608],[854,547],[733,658],[560,637],[426,786],[251,711],[56,742]],
 [[627,949],[560,637],[575,459],[408,154],[509,-226]],
 [[252,987],[251,711],[285,466],[295,12]],
 [[1218,214],[1100,139],[1070,-208],[970,-466],[971,-697]]
]
// Clip overlapping color fields to the two hemispheres.
function Regions(){
 const outline=[...folds[0],...folds[1].slice(1,-1).reverse()]
 return <>
 <defs>
 <clipPath id="hemispheres">
 {[-1,1].map(side=><polygon key={side} points={outline.map(([x,y])=>[side*x,y].join(',')).join(' ')}/>)}
 </clipPath>
 {nodes.map(([name,,,,color],i)=><radialGradient key={name} id={'field'+i}>
 <stop stopColor={color} stopOpacity=".34"/>
 <stop offset=".62" stopColor={color} stopOpacity=".13"/>
 <stop offset="1" stopColor={color} stopOpacity="0"/>
 </radialGradient>)}
 </defs>
 <g clipPath="url(#hemispheres)" className="fields">
 {nodes.map(([name,x,y],i)=><ellipse key={name} cx={x} cy={y} rx={i===3?436:690} ry={i===3?380:598} fill={'url(#field'+i+')'}/>)}
 </g>
 </>
}
function Cortex(){
 return [-1,1].map(side=><g key={side} transform={`scale(${side} 1)`}>
 {folds.map((row,i)=>{
 const line=row.map(([x,y],j)=>[x+side*16*Math.sin(j),y+side*19*Math.cos(x)]).map(pair=>pair.join(',')).join(' ')
 const [cx,cy]=row[Math.floor(row.length/2)]
 const distance=n=>Math.hypot(n[1]-side*cx,n[2]-cy)
 const nearest=nodes.reduce((a,b)=>distance(a)<distance(b)?a:b)
 return <g key={i} style={{color:nearest[4]}}>
 <polyline points={line}/>
 {row.map(([x,y],j)=><circle key={j} cx={x+side*16*Math.sin(j)} cy={y+side*19*Math.cos(x)} r={j%3?6:10}/>)}
 <circle className="pulse" r="7"><animateMotion dur={i?'4s':'10s'} begin={-i*.63+'s'} repeatCount="indefinite" path={'M'+line}/></circle>
 </g>
 })}
 </g>)
}
// Visual emphasis reflects the role of skills in both branches.
function weight(a,b){
 if(a===2 && (b===3||b===4))return 3
 if(a===1||a===5)return 2
 return 1
}

function neighbors(id){
 const [,x,y]=nodes[id]
 const results={}
 nodes.forEach(([,u,v],i)=>{
  if(i===id||i===6)return
  const dx=u-x,dy=v-y
  const horizontal=Math.abs(dx)>Math.abs(dy)
  const dir=horizontal?(dx>0?'right':'left'):(dy>0?'down':'up')
  const score=Math.hypot(dx,dy)+Math.abs(horizontal?dy:dx)*.8
  if(!results[dir]||results[dir].score>score)results[dir]={i,score}
 })
 return results
}
const arrows={up:'↑',down:'↓',left:'←',right:'→'}

// The same palette connects each route to its miniature on the map.
const edgeColor=i=>'var(--route-'+i+')'
function routePath(from,to){
 if(from===to)return null
 if(from===0)return spoke(to)
 if(to===0)return spoke(from,true)
 // One path keeps a single speed profile across the junction.
 return spoke(from,true)+spoke(to).slice(4)
}

function MapConnections({hover}){
 const related=relationships.filter(pair=>pair.includes(hover))
 return spokes.map((i,k)=>{
  const pair=related.find(edge=>edge.includes(i))
  const selected=hover===i
  const lit=selected||hover===0||!!pair
  const strength=pair?weight(...pair):1
  const line=spoke(i)
  // Each related pulse starts at the hovered section and exits through Profile.
  const motion=pair&&!selected?routePath(hover,i):line
  return <g key={i} data-weight={strength} className={'wire hub '+(hover===null?'':lit?'lit':'muted')}>
   <path d={line} stroke={edgeColor(i)}/>
   {(!selected||!related.length)&&<path className="spark" d="M-9 -6 L6 0 L-9 6" fill="none" stroke={edgeColor(i)}>
    <animateMotion rotate="auto" path={motion} dur={(6.4/strength)+'s'} begin={-k*.63+'s'} repeatCount="indefinite"/>
   </path>}
  </g>
 })
}

const mix=(a,b,t)=>a+(b-a)*t
// Ease only at the ends, with a steady middle speed along the arc.
function pace(t){
 const ramp=.22
 if(t<ramp)return t*t/(2*ramp*(1-ramp))
 if(t>1-ramp)return 1-pace(1-t)
 return (t-ramp/2)/(1-ramp)
}
const transform=(x,y,scale)=>`translate3d(${x}px,${y}px,0) scale(${scale})`

// Sample the SVG once per navigation. The browser plays the transforms and
// stroke animations together without React state updates on each frame.
function animateRoute(board,detail,{homeX,homeY,fit,focusScale,anchor,from,to,back,done}){
 const line=board.querySelector('.route-line')
 const length=line?.getTotalLength()??0
 const duration=back?560:!detail?830:Math.min(1180,640+length*.26)
 const timing={duration,fill:'both'}
 const animations=[]
 const frames=[],trail=[],tip=[]
 const startScale=detail?focusScale:fit
 const endScale=back?fit:focusScale
 const [,destX,destY]=nodes[to]
 const [,sourceX,sourceY]=nodes[from]
 const lead=Math.min(.08,100/Math.max(1,length*focusScale))
 for(let i=0;i<=64;i++){
  const t=i/64
  const u=pace(t)
  const progress=u+lead*Math.sin(Math.PI*u)
  const magnification=mix(startScale,endScale,u)
  let dx,dy
  if(!detail){
   // Interpolate screen translation and scale with the same clock. The
   // destination moves straight to its anchor without a second acceleration.
   dx=mix(homeX,-destX*focusScale,u)
   dy=mix(homeY,anchor-destY*focusScale,u)
  }else if(back){
   dx=mix(-sourceX*focusScale,homeX,u)
   dy=mix(anchor-sourceY*focusScale,homeY,u)
  }else{
   const point=line.getPointAtLength(length*u)
   dx=-point.x*focusScale
   dy=anchor-point.y*focusScale
  }
  frames.push({transform:transform(dx,dy,magnification)})
  trail.push({strokeDashoffset:String(100*(1-progress))})
  tip.push({strokeDashoffset:String(-99*progress)})
 }
 // Fade the overview labels before they grow large enough to fill the view.
 if(!detail||back){
  const opacity=back?[0,0,1]:[1,0,0]
  for(const label of board.querySelectorAll('.point,.atlas-greeting')){
   animations.push(label.animate({opacity},timing))
  }
 }
 const motion=board.animate(frames,timing)
 animations.push(motion)
 if(detail){
  animations.push(detail.firstElementChild.animate([{opacity:1},{opacity:0}],
   {duration:duration*.23,fill:'forwards',easing:'ease-out'}))
 }
 animations.push(board.animate([
  {opacity:detail ? .2 : 1,offset:0},{opacity:1,offset:.21},
  {opacity:1,offset:.82},{opacity:back ? 1 : .2,offset:1}
 ],timing))
 if(line){
  animations.push(line.animate(trail,timing))
  animations.push(board.querySelector('.route-tip').animate(
   tip,timing))
 }
 motion.onfinish=done
 return ()=>{motion.onfinish=null;animations.forEach(animation=>animation.cancel())}
}

function Overview({id,go}){
 const [open,toggle]=useState(true)
 const [target,preview]=useState(null)
 const outline=[...folds[0],...folds[1].slice(1,-1).reverse()]
 return <div className="overview" data-open={open} onPointerLeave={()=>preview(null)}>
 <button onClick={()=>{preview(null);toggle(!open)}} aria-expanded={open} aria-label={open?'Collapse map':'Expand map'}>
  <Network size={15}/><span>{open?nodes[target??id][0]:'Map'}</span>{open&&<X size={13}/>}
 </button>
 {open&&<svg viewBox="-1460 -1170 2920 2660" aria-label="Portfolio overview">
 {[-1,1].map(side=><polygon key={side} points={outline.map(([x,y])=>[side*x,y].join(',')).join(' ')} fill="var(--map-fill)" stroke="var(--map-outline)" strokeWidth="20"/>)}
 {spokes.map(b=><path key={b} d={spoke(b)} stroke={target===b||id===b?edgeColor(b):'var(--map-link)'} strokeWidth="24" fill="none"/>)}
 {nodes.map(([name,x,y],i)=>i!==6&&<g key={name} color={edgeColor(i)} tabIndex={0} role="button" aria-label={name} onPointerEnter={()=>preview(i)} onFocus={()=>preview(i)} onBlur={()=>preview(null)} onClick={()=>go(i)} onKeyDown={e=>{if(e.key==='Enter')go(i)}}>
 <circle cx={x} cy={y} r={i===3?239:295} fill="transparent"/>
 {(id===i||target===i)&&<circle cx={x} cy={y} r="158" fill="none" stroke="currentColor" strokeWidth="26"/>}
 <circle cx={x} cy={y} r={id===i?101:i===3?94:74} fill="currentColor"/></g>)}
 </svg>}
 </div>
}
const size=()=>[innerWidth,innerHeight]
function Atlas(){
 const [[w,h],resize]=useState(size)
 const [id,set]=useState(0)
 const [trip,setTrip]=useState(null)
 const mapRef=useRef(null)
 const detailRef=useRef(null)
 const mobile=w<850
 const [light,setLight]=useState(()=>{
  try{return localStorage.getItem('hari-mind-theme')==='light'}catch{return false}
 })
 useEffect(()=>{
  document.querySelector('link[rel="icon"]')?.setAttribute('href',light?'/atlas-icon.svg':'/atlas-icon-dark.svg')
 },[light])
 function switchTheme(){
  setLight(!light)
  try{localStorage.setItem('hari-mind-theme',light?'dark':'light')}catch{/* Storage may be disabled. */}
 }
 const [playing,play]=useState(false)
 const [hover,highlight]=useState(null)
 const [loss,show]=useState(false)
 const focused=id!==0||loss
 // Fit the static map and detail views independently of the controls.
 const ui=Math.max(1,Math.min(w/1760,h/1020))
 const availableHeight=Math.max(144,h-(mobile?174:76)*ui)
 const roomForIntro=!mobile&&w>=1060&&availableHeight>=565&&w/h>=1.54
 const fit=Math.min((w-24)/2760,availableHeight/2360,roomForIntro?w/4500:Infinity)
 const compactIntro=!roomForIntro&&h*.49-1172*fit>196
 const focusScale=Math.min(1.55*ui,(w-22)/(mobile?660:1060),Math.max(145,h-(mobile?264:280*ui))/550)
 const homeX=roomForIntro?760*fit:0
 const homeY=h*.49-174*fit
 const anchor=h*(mobile ? .5 : .46)
 const [,nodeX,nodeY]=nodes[id]
 const mapTransform=focused
  ?transform(-nodeX*focusScale,anchor-nodeY*focusScale,focusScale)
  :transform(homeX,homeY,fit)
 const path=trip&&!trip.back?routePath(id,trip.to):null
 const index=focused?tour.indexOf(id):-1
 const offTour=focused&&index<0
 const lastStop=index===tour.length-1
 useEffect(()=>{
  if(!playing||offTour||trip)return
  const timer=setTimeout(next,focused?9000:250)
  return ()=>clearTimeout(timer)
 },[playing,offTour,trip,index,lastStop,focused])
 function visitStop(stop){
  // Profile and the overview share node 0. Only a tour stop opens its detail.
  go(stop??0,stop===0)
 }
 function next(){
  if(lastStop)play(false)
  visitStop(tour[index+1])
 }
 function previous(){visitStop(offTour?undefined:index<0?tour.at(-1):tour[index-1])}
 function profileView(){
  play(false)
  highlight(null)
  go(0,true)
 }
 function jump(i){
  play(false)
  if(i===0)profileView()
  else go(i)
 }
 function go(to,profile=false){
  highlight(null)
  const back=to===0&&!profile
  const changed=to!==id||profile!==loss
  if(changed&&!trip&&id!==6&&to!==6&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
   setTrip({to,profile,back})
   return
  }
  if(trip&&!back)return
  setTrip(null)
  show(profile)
  set(to)
 }
 useLayoutEffect(()=>{
  if(!trip)return
  return animateRoute(mapRef.current,detailRef.current,{
   homeX,homeY,fit,focusScale,anchor,from:id,to:trip.to,back:trip.back,
   done(){show(trip.profile);set(trip.to);setTrip(null)}
  })
 },[trip,id,homeX,homeY,fit,focusScale,anchor])
 useEffect(()=>{
  const handleResize=()=>resize(size())
  window.addEventListener('resize',handleResize)
  return ()=>window.removeEventListener('resize',handleResize)
 },[])
 useEffect(()=>{
 function keys(e){
 if(e.key==='Escape'){play(false);go(0);return}
 if(trip||id===6)return
 if(e.target.closest("button")&&e.key===" ")return
 const direction=e.key.slice(5).toLowerCase()
 if(focused&&id!==6&&e.key.startsWith('Arrow')&&neighbors(id)[direction]){
 e.preventDefault()
 jump(neighbors(id)[direction].i)
 return
 }
 if(['ArrowRight','ArrowDown',' '].includes(e.key)){e.preventDefault();next()}
 if(['ArrowLeft','ArrowUp'].includes(e.key))previous()
 }
 window.addEventListener('keydown',keys)
 return ()=>window.removeEventListener('keydown',keys)
 })
 return <div className={light?"atlas light":"atlas dark"}>
 <main onPointerDownCapture={()=>play(false)} className={focused&&!trip?.back?'focused':'global'}
 data-moving={!!trip} style={{backgroundSize:25*ui+'px '+25*ui+'px'}}>
 {id!==6&&<div className="board graph-layer" ref={mapRef} data-travel={!!trip}
 aria-hidden={focused||trip?true:undefined} style={{transform:mapTransform,opacity:focused ? .2 : 1}}>
 <svg className="roads" width="1" height="1" overflow="visible">
 <Regions/>
 <g className="cortex"><Cortex/></g>
 <MapConnections hover={hover}/>
 {focused&&!trip?.back&&nodes.map(([,x,y],i)=>i!==6&&
  <circle key={'anchor-'+i} cx={x} cy={y} r={i===0?15:10} fill={edgeColor(i)}/>)}
 {path&&<g className="route-signal" strokeLinecap="round">
  <path className="route-line" d={path} pathLength="100" stroke={edgeColor(trip.to)}/>
  <path className="route-tip" d={path} pathLength="100" stroke="var(--text)"/>
 </g>}
 </svg>
 {(!focused||trip?.back)&&roomForIntro&&<Greeting onContact={()=>jump(6)} onOffDuty={()=>jump(9)}/>}
 {(!focused||trip?.back)&&nodes.map(([name,x,y,Icon,color],i)=>i!==6&&<div className="point" key={name}
 onPointerEnter={()=>{if(!trip)highlight(i)}} onPointerLeave={()=>highlight(null)}
 style={{left:x,top:y,'--c':color}}>
 {i===0?<button className="core" onClick={profileView}>
 <AtlasNodeShape kind="profile"/>
 <span className="profile-emblem"><Orbit strokeWidth={1.6}/></span>
 <b>{identity.prompt}</b>
 <small>{identity.approach} <ArrowUpRight size={40}/></small>
 </button>
 :<button className={i===3?"node experience-node":"node"} aria-label={name+' · '+captions[i]} onFocus={()=>highlight(i)} onBlur={()=>highlight(null)} onClick={()=>go(i)}>
   <AtlasNodeShape kind={i===3?'career':i===9?'contact':x<0?'learning':'creative'}/>
   <Icon className="section-icon"/><b>{name}</b>
 </button>}
 </div>)}
 </div>}
 {focused&&<div key={id} className="board" ref={detailRef} style={{transform:transform(0,anchor,focusScale)}}>
  <div className="point" style={{'--c':nodes[id][4]}}>
   {loss?<div className="branch-view loss-view"><h2>{identity.approach}</h2><AtlasLandscape/></div>
    :id===2?<Skills mobile={mobile} go={go} interact={()=>play(false)}/>
    :<Branch id={id} name={titles[id]} caption={captions[id]} interact={()=>play(false)}/>}
  </div>
 </div>}
 </main>
 <div className="viewport-controls" style={{width:w/ui,height:h/ui,transform:`scale(${ui})`}}>
 <header>{focused?<button className="exit-focus" aria-label="Back to map" aria-keyshortcuts="Escape" onClick={()=>{play(false);go(0)}}>
  <ArrowLeft size={18}/><span>Back to map</span><kbd>Esc</kbd>
 </button>:!roomForIntro&&!compactIntro&&<div className="intro-fallback">{p.name}<span>{identity.role}</span></div>}
 <button className="theme-toggle" onClick={switchTheme} aria-label={light?'Switch to dark mode':'Switch to light mode'} title={light?'Dark mode':'Light mode'}>{light?<Moon size={19}/>:<Sun size={19}/>}</button></header>
 {!focused&&compactIntro&&<Greeting compact onOffDuty={()=>jump(9)}/>}
 {focused&&id!==6&&<Overview id={id} go={jump}/>}
 {focused&&!trip&&id!==6&&<div className="directions" role="group" aria-label="Nearby sections">
 {Object.entries(neighbors(id)).map(([dir,{i}])=><button className={dir} key={dir} onClick={()=>jump(i)} style={{'--c':nodes[i][4]}}>
 <span>{arrows[dir]}</span>{nodes[i][0]}</button>)}
 </div>}
 {!focused&&<footer className="atlas-footer">
  {!roomForIntro&&<ContactActions compact onOpen={()=>jump(6)}/>}
  <span>© {new Date().getFullYear()} {p.name} · {p.location}</span>
 </footer>}
 {id!==6&&<nav aria-label="Portfolio tour" className="tour-dock">
  {focused&&<>
   <button disabled={!!trip} aria-label="Previous section" onClick={()=>{play(false);previous()}}><ArrowLeft/></button>
   <span className="tour-position" aria-live="polite">
    {!offTour&&<small>{String(index+1).padStart(2,'0')} / {String(tour.length).padStart(2,'0')}</small>}
    {nodes[id][0]}
   </span>
  </>}
  {!offTour&&<button className="play" aria-label={playing?'Pause automatic tour':'Play automatic tour'} title={playing?'Pause tour':'Auto tour'} onClick={()=>play(!playing)}>
   {playing?<Pause/>:<Play/>}
  </button>}
  <button disabled={!!trip} onClick={()=>{play(false);next()}}>
   {index<0?'Start tour':lastStop?'Home':'Next'} <ArrowRight/>
  </button>
 </nav>}
 </div>
 </div>
}
createRoot(document.getElementById('root')).render(<Atlas/>)
