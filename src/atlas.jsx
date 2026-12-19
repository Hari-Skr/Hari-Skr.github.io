import ui from './content/atlas/atlas.json'
import {memo,useCallback,useEffect,useState,useRef,useLayoutEffect} from 'react'
import {flushSync} from 'react-dom'
import {createRoot} from 'react-dom/client'
import {Orbit, GraduationCap,Network,BriefcaseBusiness,Layers, Award, Send, ArrowUpRight, ArrowLeft,ArrowRight, ArrowUp, ArrowDown, Github, Linkedin, Mail, Play, Pause, X, Users, BookOpen, Cpu, Sun, Moon, MoonStar} from 'lucide-react'
import {profile as p} from './data/portfolio'
import {identity,sections} from './data/atlasCopy'
import AtlasLandscape from './AtlasLandscape'
import AtlasMapCache, {mapWidth,mapHeight} from './AtlasMapCache'
import AtlasNodeShape from './AtlasNodeShape'
import Skills, {skillsWidth, minSkillsHeight} from './AtlasSkills'
import SideQuests from './AtlasSideQuests'
import Location from './components/Location'
import {Branch} from './AtlasBranches'
import './atlas.css'
import './atlasDetails.css'
import './atlasQuests.css'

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

function MapNote({placement='',top}){
 return <div className={'intro-map '+placement} style={{top}}>
  <span>{identity.aside}</span>
  {placement==='below-map'?<svg viewBox="0 0 90 90" aria-hidden="true">
   <path d="M5 78C42 87 71 53 55 48C33 41 38 79 67 65C95 51 64 24 19 6M31 27L19 6L42 5"/>
  </svg>:<svg viewBox="0 0 240 105" aria-hidden="true">
    <path d="M6 32C42 90 126 94 132 52C137 18 79 39 111 73Q151 112 230 23M195 29L230 23L226 58"/>
   </svg>}
 </div>
}

function MobileOverview({layout,moving,onOffDuty}){
 const {landscape,homeY,fit,footerTop,compactIntro}=layout
 if(landscape)return <MapNote placement="beside-map" top={homeY}/>
 const bottom=homeY+1030*fit
 const gap=Math.max(0,footerTop-bottom-72)
 return <>
  {compactIntro&&<Greeting compact moving={moving} onOffDuty={onOffDuty}/>}
  <MapNote placement="below-map" top={bottom+Math.min(22,gap/3)}/>
 </>
}

function Greeting({compact=false,moving,onOffDuty,onContact}){
 const [step,setStep]=useState(0)
 const [count,setCount]=useState(lines[0].length)
 const [erasing,erase]=useState(false)
 const line=lines[step]
 useEffect(()=>{
  if(moving||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const hold=!erasing&&count===line.length
  const timer=setTimeout(()=>{
   if(hold)erase(true)
   else if(erasing&&count===1){
    setStep(i=>(i+1)%lines.length)
    erase(false)
   }else setCount(n=>n+(erasing?-1:1))
  },hold?3500:erasing?32:68)
  return ()=>clearTimeout(timer)
 },[count,erasing,line,moving])
 return <div className={compact?"atlas-greeting compact":"atlas-greeting"}>
  <strong><span>{identity.greeting} </span>{p.name}</strong>
  <span className="intro-role">{identity.role}</span>
  <Location/>
  <div className="intro-copy">
   <span className="intro-line" aria-hidden="true">{line.slice(0,count)}</span>
   <span className="intro-summary">{identity.work.join(' ')}</span>
  </div>
  {!compact&&<MapNote/>}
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
  <button onClick={onOpen}>{compact?ui.contact:ui.getInTouch} <ArrowRight aria-hidden="true"/></button>
  <a className="resume-link" href={p.resume}>{ui.resume} <ArrowUpRight aria-hidden="true"/></a>
 </div>
}

function ContactLinks({onOpen}){
 return <section className="intro-contact" aria-label={ui.contact}>
  <ContactActions onOpen={onOpen}/>
  <div className="social-links">
   <a href={'mailto:'+p.email}><Mail/> {ui.email}</a>
   <a href={p.linkedin}><Linkedin/> {ui.linkedin}</a>
   <a href={p.github}><Github/> {ui.github}</a>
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
const tourEnd='tour-end'
// Relationships describe meaning. Only Profile spokes supply geometry.
const relationships=[[7,1],[1,2],[1,3],[1,5],[1,8],[2,3],[5,3],[8,3],[2,4],[1,4],[5,4],[4,3]]
const handles={
 7:[-225,-164,-394,-504],
 1:[-360,-70,-570,-70],2:[-347,192,-430,540],
 3:[0,240,0,478],4:[347,192,430,540],
 5:[225,-164,394,-504],8:[360,-70,570,-70],
}
const spokes=Object.keys(handles).map(Number)
const onGraph=id=>id===0||Object.hasOwn(handles,id)
function spoke(i,inward=false){
 const [,x,y]=nodes[i]
 const [ax,ay,bx,by]=handles[i]
 return inward?`M${x} ${y} C${bx} ${by} ${ax} ${ay} 0 0`
  :`M0 0 C${ax} ${ay} ${bx} ${by} ${x} ${y}`
}
// The live drawing and both travel buffers share the same origin and bounds.
const mapViewBox=[-mapWidth/2,-mapHeight/2,mapWidth,mapHeight].join(' ')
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
 return <g key={i} className="fold" style={{'--fold-color':nearest[4]}}>
 <polyline points={line}/>
 {row.map(([x,y],j)=><circle key={j} cx={x+side*16*Math.sin(j)} cy={y+side*19*Math.cos(x)} r={j%3?6:10}/>)}
 <circle className="pulse" r="7"><animateMotion dur={i?'4s':'10s'} begin={-i*.63+'s'} repeatCount="indefinite" path={'M'+line}/></circle>
 </g>
 })}
 </g>)
}
const Brain=memo(function Brain(){
 return <>
  <Regions/>
  <g className="cortex"><Cortex/></g>
 </>
})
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
  if(i===id||!onGraph(i))return
  const dx=u-x,dy=v-y
  const horizontal=Math.abs(dx)>Math.abs(dy)
  const dir=horizontal?(dx>0?'right':'left'):(dy>0?'down':'up')
  const score=Math.hypot(dx,dy)+Math.abs(horizontal?dy:dx)*.8
  if(!results[dir]||results[dir].score>score)results[dir]={i,score}
 })
 return results
}
const arrows={
 up:{key:'ArrowUp',symbol:'↑',Icon:ArrowUp},
 down:{key:'ArrowDown',symbol:'↓',Icon:ArrowDown},
 left:{key:'ArrowLeft',symbol:'←',Icon:ArrowLeft},
 right:{key:'ArrowRight',symbol:'→',Icon:ArrowRight},
}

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

const intervals=64
// Cache graph coordinates so resizing and rotation reuse the same geometry.
const cameraRoutes=new Map()
function cameraRoute(line){
 const path=line.getAttribute('d')
 if(cameraRoutes.has(path))return cameraRoutes.get(path)
 const length=line.getTotalLength()
 const samples=Array.from({length:intervals+1},(_,i)=>{
  const {x,y}=line.getPointAtLength(length*pace(i/intervals))
  return {x,y}
 })
 // A pair of spokes can meet at a sharp angle. Ease the camera around that
 // corner while the signal follows the exact SVG. Preserve both endpoints.
 const points=samples.map((point,i)=>{
  if(i<2||i>intervals-2)return point
  const average=axis=>(samples[i-2][axis]+2*samples[i-1][axis]+3*point[axis]
   +2*samples[i+1][axis]+samples[i+2][axis])/9
  return {x:average('x'),y:average('y')}
 })
 const route={length,points}
 cameraRoutes.set(path,route)
 return route
}

function animateRoute(board,detail,incoming,{homeX,homeY,fit,focusScale,anchor,from,to,back,quick,startTime,done}){
 const line=board.querySelector('.route-line')
 const zoom=!detail||back
 const route=zoom?null:cameraRoute(line)
 const length=route?.length??line?.getTotalLength()??0
 const travelTime=quick?260:Math.min(1180,640+length*.26)
 const duration=back?560:zoom?830:travelTime
 const timing={duration,fill:'both'}
 const animations=[]
 const frames=[],trail=[],tip=[]
 const [,x,y]=nodes[back?from:to]
 const lead=Math.min(.08,100/Math.max(1,length*focusScale))
 for(let i=0;i<=intervals;i++){
  const t=i/intervals
  const u=zoom?t*t*(3-2*t):pace(t)
  if(zoom){
   // Interpolate magnification in log space. Keep the selected node on a
   // straight screen-space path even as the rest of the map expands.
   const z=back?1-u:u
   const scale=fit*(focusScale/fit)**z
   const dx=mix(homeX+x*fit,0,z)-x*scale
   const dy=mix(homeY+y*fit,anchor,z)-y*scale
   frames.push({transform:transform(dx,dy,scale)})
  }else{
   const point=route.points[i]
   frames.push({transform:transform(-point.x*focusScale,anchor-point.y*focusScale,focusScale)})
  }
  if(line){
   const progress=u+lead*Math.sin(Math.PI*u)
   trail.push({strokeDashoffset:String(100*(1-progress))})
   tip.push({strokeDashoffset:String(-99*progress)})
  }
 }
 // Keep the selected node visible until the incoming content takes its place.
 if(zoom){
  for(const label of board.querySelectorAll('.point,.atlas-greeting')){
   const selected=Number(label.dataset.node)===(back?from:to)
   animations.push(label.animate([
    {opacity:1,offset:0},{opacity:1,offset:selected ? .4 : 0},
    {opacity:0,offset:selected ? .76 : .44},{opacity:0,offset:1}
   ],{...timing,direction:back?'reverse':'normal'}))
  }
 }
 const motion=board.animate(frames,timing)
 animations.push(motion)
 if(detail){
  animations.push(detail.firstElementChild.animate([{opacity:1},{opacity:0}],
   {duration:duration*.23,fill:'forwards',easing:'ease-out'}))
 }
 if(incoming){
  animations.push(incoming.animate([
   {opacity:0,offset:0},{opacity:0,offset:zoom ? .62 : .8},{opacity:1,offset:1}
  ],timing))
 }
 animations.push(board.animate([
  {opacity:from===tourEnd ? 0 : detail ? .2 : 1,offset:0},{opacity:1,offset:.21},
  {opacity:1,offset:zoom ? .56 : .8},{opacity:back ? 1 : .2,offset:1}
 ],timing))
 if(line){
  animations.push(line.animate(trail,timing))
  animations.push(board.querySelector('.route-tip').animate(
   tip,timing))
 }
 // Keep the original clock when a mobile toolbar resize changes the geometry.
 if(startTime!=null)for(const animation of animations)animation.startTime=startTime
 motion.onfinish=done
 return ()=>{motion.onfinish=null;animations.forEach(animation=>animation.cancel())}
}

function Overview({id,go,open,toggle}){
 const [target,preview]=useState(null)
 const outline=[...folds[0],...folds[1].slice(1,-1).reverse()]
 return <div className="overview" data-open={open} onPointerLeave={()=>preview(null)}>
 <button onClick={()=>{preview(null);toggle(!open)}} aria-expanded={open} aria-label={open?ui.collapse:ui.expand}>
  <Network size={15}/><span>{open?nodes[target??id][0]:ui.map}</span>{open&&<X size={13}/>}
 </button>
 {open&&<svg viewBox="-1460 -1170 2920 2660" aria-label={ui.overview}>
 {[-1,1].map(side=><polygon key={side} points={outline.map(([x,y])=>[side*x,y].join(',')).join(' ')} fill="var(--map-fill)" stroke="var(--map-outline)" strokeWidth="20"/>)}
 {spokes.map(b=><path key={b} d={spoke(b)} stroke={target===b||id===b?edgeColor(b):'var(--map-link)'} strokeWidth="24" fill="none"/>)}
 {nodes.map(([name,x,y],i)=>onGraph(i)&&<g key={name} color={edgeColor(i)} tabIndex={0} role="button" aria-label={name}
 onPointerEnter={()=>preview(i)} onFocus={()=>preview(i)} onBlur={()=>preview(null)} onClick={()=>go(i)}
 onKeyDown={e=>{
  if(e.key!=='Enter'&&e.key!==' ')return
  e.preventDefault()
  if(!e.repeat)go(i)
 }}>
 <circle cx={x} cy={y} r={i===3?239:295} fill="transparent"/>
 {(id===i||target===i)&&<circle cx={x} cy={y} r="158" fill="none" stroke="currentColor" strokeWidth="26"/>}
 <circle cx={x} cy={y} r={id===i?101:i===3?94:74} fill="currentColor"/></g>)}
 </svg>}
 </div>
}
// Only one snapshot transition can own the document at a time. A new page
// can interrupt a wipe without the previous cleanup resetting its styles.
let activeTransition
function transitionAtlas(kind,update,roads){
 const root=document.documentElement
 if(!document.startViewTransition||window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  update()
  return
 }
 // Keep both snapshots on the same signal frame. A focused or travelling
 // map already owns its pause and must stay paused when the wipe ends.
 const freeze=roads&&!roads.animationsPaused()
 if(freeze)roads.pauseAnimations()
 root.dataset.atlasTransition=kind
 const transition=document.startViewTransition(()=>flushSync(update))
 activeTransition=transition
 transition.ready.catch(()=>{}) // A second navigation may skip the snapshots.
 function cleanup(){
  if(freeze&&roads.isConnected&&!roads.closest('[inert]'))roads.unpauseAnimations()
  if(activeTransition!==transition)return
  delete root.dataset.atlasTransition
  activeTransition=null
 }
 return transition.finished.then(cleanup,cleanup)
}

function TourEnd({go,moving}){
 const heading=useRef(null)
 useLayoutEffect(()=>{heading.current.focus()},[])
 return <div className="tour-end" inert={moving}>
  <div className="tour-end-trail" aria-hidden="true">
   {tour.map((stop,index)=><i key={stop} style={{background:edgeColor(stop),'--step':index}}/>)}
  </div>
  <h1 ref={heading} tabIndex={-1}><span>{ui.completed}</span>{ui.whereNext}</h1>
  <div className="tour-end-options">
   <button onClick={()=>go(9)}><MoonDoodle/>{ui.exploreQuests}<ArrowRight aria-hidden="true"/></button>
   <button onClick={()=>go(6)}><Send aria-hidden="true"/>{ui.contactMe}<ArrowRight aria-hidden="true"/></button>
  </div>
 </div>
}
const size=()=>[innerWidth,innerHeight]

// Pick the overview at entry and on rotation. Both layouts share the camera,
// detail views and tour state, so rotating never navigates away from a stop.
function overviewLayout(w,h,uiScale){
 const landscape=w>h&&(w<850||(w<=1024&&h<=540))
 const mobile=w<850||landscape
 const footerTop=h-(h<=690?100:124)
 if(landscape){
  // Reserve the left column for the annotation and the lower edge for actions.
  const height=Math.max(96,footerTop-12)
  const fit=Math.min(w*.56/2760,height/2060)
  return {mobile,landscape,footerTop,fit,homeX:w*.155,homeY:6+height/2,
   roomForIntro:false,compactIntro:false}
 }
 const availableHeight=Math.max(144,h-(mobile?174:76)*uiScale)
 const roomForIntro=!mobile&&w>=1060&&availableHeight>=565&&w/h>=1.54
 const noteFit=mobile?Math.max(96,footerTop-72-54)/2060:Infinity
 const fit=Math.min((w-24)/2760,availableHeight/2360,roomForIntro?w/4500:Infinity,noteFit)
 const homeX=roomForIntro?760*fit:0
 const homeY=Math.min(h*.49-174*fit,mobile?footerTop-72-1030*fit:Infinity)
 const compactIntro=!roomForIntro&&homeY-998*fit>218*uiScale
 return {mobile,landscape,footerTop,fit,homeX,homeY,roomForIntro,compactIntro}
}

function mobileSkillsLayout(w,h,landscape,mapOpen){
 // Leave the header, minimap and two rows of navigation clear.
 const top=h<=580?58:mapOpen?188:104
 const bottom=h<=580?116:124
 const available=Math.max(1,h-top-bottom)
 const width=landscape?skillsWidth:640
 const scale=Math.min(Math.max(1,w-24)/width,available/(landscape?520:minSkillsHeight))
 return {
  height:landscape?520:Math.min(900,available/scale),
  transform:transform(0,top+available/2,scale),
 }
}

export default function Atlas(){
 const [[w,h],resize]=useState(size)
 const [id,set]=useState(0)
 const [trip,setTrip]=useState(null)
 const [queuedNode,queueNode]=useState(null)
 const [mapOpen,setMapOpen]=useState(null)
 const mapRef=useRef(null)
 const detailRef=useRef(null)
 const incomingRef=useRef(null)
 const [light,setLight]=useState(()=>{
  try{return localStorage.getItem('hari-mind-theme')==='light'}catch{return false}
 })
 useEffect(()=>{
  document.querySelector('link[rel="icon"]')?.setAttribute('href',light?'/atlas-icon.svg':'/atlas-icon-dark.svg')
 },[light])
 const themeRequest=useRef({light,busy:false})
 async function switchTheme(){
  // Rapid clicks change the target palette without overlapping snapshots.
  const request=themeRequest.current
  request.light=!request.light
  if(request.busy)return
  request.busy=true
  try{
   let next
   do{
    next=request.light
    await transitionAtlas('theme',()=>{
     setLight(next)
     try{localStorage.setItem('hari-mind-theme',next?'light':'dark')}catch{/* Storage may be disabled. */}
    },mapRef.current?.querySelector('.roads'))
   }while(next!==request.light)
  }finally{
   request.busy=false
  }
 }
 const [playing,play]=useState(false)
 const [hover,highlight]=useState(null)
 const [loss,show]=useState(false)
 const focused=id!==0||loss
 const standalone=!onGraph(id)
 // Side quests has a camera position but no spoke or tour controls.
 const enteringQuests=trip?.to===9
 const fromEnd=id===tourEnd&&enteringQuests
 const hasMap=!standalone||id===9||fromEnd
 // Fit the static map and detail views independently of the controls.
 const uiScale=Math.max(1,Math.min(w/1760,h/1020))
 const layout=overviewLayout(w,h,uiScale)
 const {mobile,landscape,roomForIntro,compactIntro,fit,homeX,homeY}=layout
 const focusScale=Math.min(1.55*uiScale,(w-22)/(mobile?660:1060),Math.max(145,h-(mobile?264:280*uiScale))/550)
 const anchor=h*(mobile ? .5 : .46)
 const mapTransform=focused&&hasMap&&!fromEnd
  ?transform(-nodes[id][1]*focusScale,anchor-nodes[id][2]*focusScale,focusScale)
  :transform(homeX,homeY,fit)
 const path=trip&&!trip.back&&!enteringQuests?routePath(id,trip.to):null
 const details=focused&&id!==tourEnd&&id!==9?[id]:[]
 if(trip&&!trip.back&&!enteringQuests)details.push(trip.to)
 const skillsMapOpen=mapOpen??(h>=700)
 let expanded=mapOpen??true
 if(mobile&&id===2)expanded=skillsMapOpen
 const skillsLayout=mobile&&details.includes(2)?mobileSkillsLayout(w,h,landscape,skillsMapOpen):null
 function detailTransform(section){
  if(section===2&&skillsLayout)return skillsLayout.transform
  return transform(0,anchor,focusScale)
 }
 const index=focused?tour.indexOf(id):-1
 const startingTour=index<0
 const lastStop=index===tour.length-1
 const tourAction=startingTour?ui.start:lastStop?ui.finish:ui.next
 const nearby=focused&&!trip&&!standalone?neighbors(id):null
 // Leave room for a destination label, its keycap and the viewport margin.
 const detailWidth=id===2&&!mobile?skillsWidth:640
 const narrowDirections=(w-detailWidth*focusScale)/(2*uiScale)<240
 const go=useCallback((to,profile=false,quick=false)=>{
  highlight(null)
  const back=to===0&&!profile
  if(back||!onGraph(to))queueNode(null)
  if(!focused||standalone)setMapOpen(null)
  const changed=to!==id||profile!==loss
  const questZoom=(to===9&&(!focused||id===tourEnd))||(id===9&&back)
  const canTravel=questZoom||(!standalone&&onGraph(to))
  if(changed&&!trip&&canTravel&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
   setTrip({to,profile,back,quick,startTime:document.timeline.currentTime})
   return
  }
  if(trip&&!back)return
  function open(){
   setTrip(null)
   show(profile)
   set(to)
  }
  if(changed&&(standalone||!onGraph(to)))transitionAtlas('page',open)
  else open()
 },[id,loss,trip,focused,standalone])
 const visitStop=useCallback(stop=>{
  // Profile and the overview share node 0. Only a tour stop opens its detail.
  go(stop??0,stop===0)
 },[go])
 const next=useCallback(()=>{
  if(lastStop)play(false)
  visitStop(lastStop?tourEnd:tour[index+1])
 },[lastStop,index,visitStop])
 function advanceTour(){
  play(false)
  next()
 }
 useEffect(()=>{
  if(!playing||standalone||trip)return
  const timer=setTimeout(next,focused?9000:250)
  return ()=>clearTimeout(timer)
 },[playing,standalone,trip,focused,next])
 function previous(){
  play(false)
  visitStop(index<0?tour.at(-1):tour[index-1])
 }
 function profileView(){
  play(false)
  highlight(null)
  go(0,true)
 }
 function jump(i){
  play(false)
  go(i,i===0)
 }
 // Resolve each key against the last requested stop. A burst of presses
 // needs at most one follow-up trip, even if it crosses several nodes.
 function moveNearby(direction){
  const from=queuedNode??trip?.to??id
  const destination=neighbors(from)[direction]
  if(!destination)return
  play(false)
  if(trip)queueNode(destination.i)
  else go(destination.i,destination.i===0,true)
 }
 useLayoutEffect(()=>{
  if(trip||queuedNode===null)return
  queueNode(null)
  go(queuedNode,queuedNode===0,true)
 },[trip,queuedNode,go])
 const pauseMap=focused||!!trip
 useLayoutEffect(()=>{
  const roads=mapRef.current?.querySelector('.roads')
  if(!roads||!pauseMap)return
  roads.pauseAnimations()
  return ()=>roads.unpauseAnimations()
 },[pauseMap,hasMap])
 useLayoutEffect(()=>{
  if(!trip)return
  return animateRoute(mapRef.current,detailRef.current,incomingRef.current,{
   homeX,homeY,fit,focusScale,anchor,from:id,...trip,
   done(){show(trip.profile);set(trip.to);setTrip(null)}
  })
 },[trip,id,homeX,homeY,fit,focusScale,anchor])
 useEffect(()=>{
  const handleResize=()=>resize(size())
  window.addEventListener('resize',handleResize)
  return ()=>window.removeEventListener('resize',handleResize)
 },[])
 useLayoutEffect(()=>{
  function keys(e){
   if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey)return
   if(e.key==='Escape'){play(false);go(0);return}
   if(enteringQuests)return
   if(id===tourEnd&&(e.key==='ArrowLeft'||e.key==='ArrowUp')&&!e.shiftKey){
    e.preventDefault()
    if(!e.repeat)previous()
    return
   }
   if(standalone||trip?.back)return
   if(e.shiftKey){
    if(e.key.startsWith('Arrow')&&(focused||trip)){
     e.preventDefault()
     if(!e.repeat)moveNearby(e.key.slice(5).toLowerCase())
    }
    return
   }
   if(trip)return
   if(e.key===' '){
    if(e.target.closest('button,.side-quests'))return
    e.preventDefault()
    if(!e.repeat)advanceTour()
    return
   }
   if(!e.key.startsWith('Arrow'))return
   const direction=e.key.slice(5).toLowerCase()
   e.preventDefault()
   if(e.repeat)return
   if(direction==='right'||direction==='down')advanceTour()
   else if(direction==='left'||direction==='up')previous()
  }
  window.addEventListener('keydown',keys)
  return ()=>window.removeEventListener('keydown',keys)
 })
 return <div className={light?"atlas light":"atlas dark"} data-layout={mobile?(landscape?'landscape':'portrait'):'desktop'}>
 <main onPointerDownCapture={()=>play(false)} className={focused&&!trip?.back&&!fromEnd?'focused':'global'}
 data-moving={!!trip} style={{backgroundSize:25*uiScale+'px '+25*uiScale+'px'}}>
 {id===tourEnd&&<TourEnd go={jump} moving={fromEnd}/>}
 {hasMap&&<div className="board graph-layer" ref={mapRef} data-travel={!!trip}
 inert={pauseMap} style={{transform:mapTransform,opacity:focused ? .2 : 1,
  '--tap-size':mobile?Math.min(420,44/fit)+'px':undefined}}>
 {mobile&&<AtlasMapCache key={light?'light':'dark'} focused={focused} trip={trip} hover={hover}/>}
 <svg className="roads" width={mapWidth} height={mapHeight} viewBox={mapViewBox} overflow="visible">
 <Brain/>
 <MapConnections hover={hover}/>
 {focused&&!trip?.back&&!fromEnd&&nodes.map(([,x,y],i)=>onGraph(i)&&
  <circle key={'anchor-'+i} cx={x} cy={y} r={i===0?15:10} fill={edgeColor(i)}/>)}
 </svg>
 {path&&<svg className="route-signal" width="1" height="1" overflow="visible" strokeLinecap="round" fill="none">
  <path className="route-line" d={path} pathLength="100" stroke={edgeColor(trip.to)}/>
  <path className="route-tip" d={path} pathLength="100" stroke="var(--text)"/>
 </svg>}
 {(!focused||trip?.back)&&roomForIntro&&<Greeting moving={!!trip} onContact={()=>jump(6)} onOffDuty={()=>jump(9)}/>}
 {(!focused||trip?.back||fromEnd)&&nodes.map(([name,x,y,Icon,color],i)=>i!==6&&<div className="point" key={name} data-node={i}
 onPointerEnter={e=>{if(!trip&&e.pointerType!=='touch')highlight(i)}} onPointerLeave={()=>highlight(null)}
 style={{left:x,top:y,'--c':color}}>
 {i===0?<button className="core" onClick={profileView}>
 <AtlasNodeShape kind="profile"/>
 <span className="profile-emblem"><Orbit strokeWidth={1.6}/></span>
 <b>{identity.prompt}</b>
 <small>{identity.approach} <ArrowUpRight size={40}/></small>
 </button>
 :<button className={i===3?"node experience-node":i===9?"node quests-node":"node"} aria-label={name+' · '+captions[i]} onFocus={()=>highlight(i)} onBlur={()=>highlight(null)} onClick={()=>jump(i)}>
   <AtlasNodeShape kind={i===3?'career':i===9?'quests':x<0?'learning':'creative'}/>
   {i===9?<MoonDoodle/>:<Icon className="section-icon"/>}<b>{name}</b>
 </button>}
 </div>)}
 </div>}
 {(id===9||enteringQuests)&&<div className="quest-layer" inert={!!trip}
  ref={id===9?detailRef:incomingRef}>
  <SideQuests moving={!!trip}><MoonDoodle/></SideQuests>
 </div>}
 {details.map(section=><div key={section} className="board detail-layer" inert={!!trip}
  ref={focused&&section===id?detailRef:incomingRef}
  style={{transform:detailTransform(section)}}>
  <div className="point" style={{'--c':nodes[section][4]}}>
   {section===0?<div className="branch-view loss-view"><h2>{identity.approach}</h2><AtlasLandscape moving={!!trip}/></div>
    :section===2?<Skills vertical={mobile&&!landscape} height={skillsLayout?.height} go={go} interact={()=>play(false)}/>
    :<Branch id={section} name={titles[section]} caption={captions[section]} interact={()=>play(false)}/>}
  </div>
 </div>)}
 </main>
 <div className="viewport-controls" style={{width:w/uiScale,height:h/uiScale,transform:`scale(${uiScale})`}}>
 <header>{focused?<button className="exit-focus" aria-label={ui.back} aria-keyshortcuts="Escape" onClick={()=>{play(false);go(0)}}>
  <ArrowLeft size={18}/><span data-short={ui.map}>{ui.back}</span><kbd>{ui.escape}</kbd>
 </button>:!roomForIntro&&!compactIntro&&<div className="intro-fallback">{p.name}<span>{identity.role}</span><Location/></div>}
 <button className="theme-toggle" onClick={switchTheme} aria-label={light?ui.switchDark:ui.switchLight} title={light?ui.dark:ui.light}>{light?<Moon size={19}/>:<Sun size={19}/>}</button></header>
 {!focused&&(mobile
  ?<MobileOverview layout={layout} moving={!!trip} onOffDuty={()=>jump(9)}/>
  :compactIntro&&<Greeting compact moving={!!trip} onOffDuty={()=>jump(9)}/>)}
 {focused&&!standalone&&<Overview id={id} go={jump} open={expanded} toggle={setMapOpen}/>}
 {nearby&&<div className="directions" data-narrow={narrowDirections} role="group" aria-label={ui.nearby}>
 {Object.entries(nearby).map(([dir,{i}])=>{
  const {key,symbol,Icon}=arrows[dir]
  return <button className={dir} key={dir} onClick={()=>jump(i)} style={{'--c':nodes[i][4]}}
   aria-keyshortcuts={'Shift+'+key} title={`${ui.shift} + ${symbol}`}>
   <kbd aria-hidden="true"><span>{ui.shift}</span><Icon size={15} strokeWidth={2.25}/></kbd>
   {nodes[i][0]}
  </button>
 })}
 </div>}
 {!focused&&<footer className="atlas-footer">
  {!roomForIntro&&<ContactActions compact onOpen={()=>jump(6)}/>}
  <span>© {new Date().getFullYear()} {p.name}</span>
 </footer>}
 {!standalone&&<nav aria-label={ui.tour} className="tour-dock" inert={enteringQuests}>
  {focused&&<>
   <button disabled={!!trip} aria-label={ui.previous} aria-keyshortcuts={trip?undefined:'ArrowLeft ArrowUp'}
    title={`${ui.previous} (${arrows.left.symbol} / ${arrows.up.symbol})`} onClick={previous}>
    <ArrowLeft aria-hidden="true"/>
   </button>
   <span className="tour-position" aria-live="polite">
    <small>{String(index+1).padStart(2,'0')} / {String(tour.length).padStart(2,'0')}</small>
    {nodes[id][0]}
   </span>
  </>}
  <button className="play" aria-label={playing?ui.pauseLabel:ui.playLabel} title={playing?ui.pause:ui.auto} onClick={()=>play(!playing)}>
   {playing?<Pause/>:<Play/>}
  </button>
  <button disabled={!!trip} aria-keyshortcuts={trip?undefined:'ArrowRight ArrowDown Space'}
   title={`${tourAction} (${arrows.right.symbol} / ${arrows.down.symbol} / ${ui.space})`} onClick={advanceTour}>
   {tourAction}
   {startingTour?<kbd aria-hidden="true">{ui.space}</kbd>:<ArrowRight aria-hidden="true"/>}
  </button>
 </nav>}
 </div>
 </div>
}
createRoot(document.getElementById('root')).render(<Atlas/>)
