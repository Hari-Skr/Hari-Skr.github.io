import {useEffect,useState,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {Orbit, GraduationCap,Network,BriefcaseBusiness,Layers, Award, Send, ArrowUpRight, ArrowLeft,ArrowRight, Plus, Minus, Scan, Github, Mouse, Play, Pause, X, Users, BookOpen, Cpu, Sun, Moon} from 'lucide-react'
import {profile as p} from './data/portfolio'
import {identity,sections} from './data/atlasCopy'
import AtlasLandscape from './AtlasLandscape'
import {Branch,Skills} from './AtlasBranches'
import {measureRoute,useAtlasCamera} from './useAtlasCamera'
import './atlas.css'

const nodes=[
 [0,0,Cpu,'#97e2d6'],
 [-952,0,GraduationCap,'#b5bafa'],
 [-690,620,Network,'#89ddcc'],
 [0,661,BriefcaseBusiness,'#ff9589'],
 [690,620,Layers,'#7dcaff'],
 [690,-636,Award,'#f7ce69'],
 [0,1160,Send,'#96dfd4'],
 [-690,-636,BookOpen,'#a4c4f0'],
 [952,0,Users,'#e1b2ce']
].map((geometry,i)=>[sections[i].label,...geometry])
const titles=sections.map(section=>section.title)
const captions=sections.map(section=>section.hint)
const tour=[7,1,2,5,8,4,3,6]
const edges=[[0,7],[0,1],[0,2],[0,3],[0,4],[0,5],[3,6],[0,8],[7,1],[1,2],[1,3],[1,5],[1,8],[2,3],[5,3],[8,3],[2,4],[1,4],[5,4]]
const isSpoke=(a,b)=>a===0||b===6
function curve(a,b){
 const [,x,y]=nodes[a], [,u,v]=nodes[b]
 const controls={
 '7-1':'-908 -515 -992 -289','1-2':'-984 272 -917 530',
 '1-3':'-608 -135 -750 540','1-5':'-543 -657 280 -925',
 '1-8':'-456 -700 456 -556','0-1':'-360 -70 -570 -70',
 '0-7':'-225 -164 -394 -504','0-2':'-347 192 -430 540',
 '0-4':'347 192 430 540','0-5':'225 -164 394 -504',
 '3-6':'0 824 0 1020','0-8':'360 -70 570 -70',
 '2-3':'-871 578 -642 742','5-3':'267 -648 525 648',
 '8-3':'610 365 214 677','0-3':'0 240 0 478',
 '2-4':'-252 296 252 296','1-4':'-554 355 204 268','5-4':'478 -234 482 258'
 }
 return `M${x} ${y} C${controls[a+'-'+b]} ${u} ${v}`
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
  if(i===id)return
  const dx=u-x,dy=v-y
  const horizontal=Math.abs(dx)>Math.abs(dy)
  const dir=horizontal?(dx>0?'right':'left'):(dy>0?'down':'up')
  const score=Math.hypot(dx,dy)+Math.abs(horizontal?dy:dx)*.8
  if(!results[dir]||results[dir].score>score)results[dir]={i,score}
 })
 return results
}
const arrows={up:'↑',down:'↓',left:'←',right:'→'}

function route(from,to){
 const queue=[[from]],seen=new Set([from])
 for(const path of queue){
 const last=path.at(-1)
 if(last===to)return path
 for(const pair of edges){
 if(!pair.includes(last))continue
 const next=pair.find(n=>n!==last)
 if(!seen.has(next)){seen.add(next);queue.push([...path,next])}
 }
 }
}
// The same palette connects each route to its miniature on the map.
const edgeColor=i=>'var(--route-'+i+')'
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
 {edges.filter(([a,b])=>isSpoke(a,b)).map(([a,b])=><path key={b} d={curve(a,b)} stroke={(target??id)===b?edgeColor(b):'var(--map-link)'} strokeWidth="24" fill="none"/>)}
 {nodes.map(([name,x,y],i)=><g key={name} color={edgeColor(i)} tabIndex={0} role="button" aria-label={name} onPointerEnter={()=>preview(i)} onFocus={()=>preview(i)} onBlur={()=>preview(null)} onClick={()=>go(i)} onKeyDown={e=>{if(e.key==='Enter')go(i)}}>
 <circle cx={x} cy={y} r={i===3||i===6?239:295} fill="transparent"/>
 {(id===i||target===i)&&<circle cx={x} cy={y} r="158" fill="none" stroke="currentColor" strokeWidth="26"/>}
 <circle cx={x} cy={y} r={id===i?101:i===3?94:74} fill="currentColor"/></g>)}
 </svg>}
 </div>
}
const size=()=>[innerWidth,innerHeight]
function Atlas(){
 const [[w,h],resize]=useState(size)
 const [id,set]=useState(0)
 const [flight,fly]=useState(false)
 const drag=useRef(),paths=useRef({}),surface=useRef(null)
 const mobile=w<850
 const [light,setLight]=useState(()=>{
  try{return localStorage.getItem('hari-mind-theme')==='light'}catch{return false}
 })
 function switchTheme(){
  setLight(!light)
  try{localStorage.setItem('hari-mind-theme',light?'dark':'light')}catch{/* Storage may be disabled. */}
 }
 const [playing,play]=useState(false)
 const [hover,highlight]=useState(null)
 const [loss,show]=useState(false)
 const focused=id!==0||loss
 // Keep controls legible on large displays without tying them to canvas zoom.
 const ui=Math.max(1,Math.min(w/1760,h/1020))
 const availableHeight=Math.max(144,h-(mobile?174:76)*ui)
 const fit=Math.min((w-24)/2760,availableHeight/2360)
 const focusScale=Math.min(1.55*ui,(w-22)/(mobile?660:1060),Math.max(145,h-(mobile?264:280*ui))/550)
 const camera=useAtlasCamera({width:w,height:h,fit,focusScale,mobile,ui,focused,id,nodes,onFlight:fly})
 const index=tour.indexOf(id)
 useEffect(()=>{
 if(!playing||flight||loss)return
 const timer=setTimeout(()=>{
 if(id===6)play(false)
 next()
 },id===0?250:9000)
 return ()=>clearTimeout(timer)
 })
 function next(){go(tour[index+1]??0)}
 function previous(){go(index<0?6:tour[index-1]??0)}
 function profileView(){
  play(false)
  highlight(null)
  camera.travel(null,0,true,()=>{show(true);set(0)})
 }
 function jump(i){
  play(false)
  if(i===0)profileView()
  else go(i)
 }
 function go(to){
  highlight(null)
  const path=id===to?null:measureRoute(route(id,to),edges,paths.current)
  camera.travel(path,to,false,()=>{show(false);set(to)})
 }
 useEffect(()=>{
  const fit=()=>{camera.stop();resize(size())}
  window.addEventListener('resize',fit)
  return ()=>window.removeEventListener('resize',fit)
 },[])
 useEffect(()=>{
 function keys(e){
 if(e.key==='Escape'){play(false);go(0);return}
 if(flight||e.target.closest("button")&&e.key===" ")return
 const direction=e.key.slice(5).toLowerCase()
 if(focused&&e.key.startsWith('Arrow')&&neighbors(id)[direction]){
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
 function zoom(factor){
  highlight(null)
  play(false)
  camera.zoom(factor,()=>go(0))
 }
 useEffect(()=>{
  const element=surface.current
  function wheel(event){
   event.preventDefault()
   highlight(null)
   play(false)
   const unit=event.deltaMode===1?16:event.deltaMode===2?h:1
   if(event.ctrlKey)zoom(Math.exp(-event.deltaY*.01))
   else camera.pan(event.deltaX*unit,event.deltaY*unit)
  }
  element.addEventListener('wheel',wheel,{passive:false})
  return ()=>element.removeEventListener('wheel',wheel)
 })

 return <div className={light?"atlas light":"atlas dark"}>
 <main ref={surface} onPointerDownCapture={()=>play(false)} className={focused?'focused':'global'}
 onPointerDown={e=>{if(!e.target.closest('button,a')){drag.current=[e.clientX,e.clientY];e.currentTarget.setPointerCapture(e.pointerId)}}}
 onLostPointerCapture={()=>drag.current=null}
 onPointerMove={e=>{if(drag.current){camera.pan(drag.current[0]-e.clientX,drag.current[1]-e.clientY,true);drag.current=[e.clientX,e.clientY]}}}
 style={{backgroundSize:25*ui+'px '+25*ui+'px'}}>
 <div className="board" ref={camera.board}>
 <svg className="roads" width="1" height="1" overflow="visible">
 <Regions/>
 <g className="cortex"><Cortex/></g>
 {edges.map(([a,b],k)=><g key={k} data-weight={weight(a,b)} data-bridge={!isSpoke(a,b)} className={'wire '+(isSpoke(a,b)?'hub ':'cross ')+(hover===null?'':a===hover||b===hover?'lit':'muted')}>
 <path ref={el=>{paths.current[k]=el}} d={curve(a,b)} stroke={edgeColor(b)}/>
 <path className="spark" d="M-9 -6 L6 0 L-9 6" fill="none" stroke={edgeColor(b)}>
 <animateMotion rotate="auto" path={curve(a,b)} dur={(6.4/weight(a,b))+'s'} begin={-k*.63+'s'} repeatCount="indefinite"/>
 </path></g>)}
 <path ref={camera.trace} style={{display:'none'}} pathLength="1" stroke="var(--travel)" strokeDasharray="1 1" className="trace"/>
 <circle ref={camera.dot} style={{display:'none'}} r="9" fill="var(--travel)"/>
 </svg>
 {nodes.map(([name,x,y,Icon,color],i)=><div className="point" key={name} onPointerEnter={()=>{if(!camera.moving()&&!focused)highlight(i)}} onPointerLeave={()=>{if(!camera.moving())highlight(null)}} data-current={id===i} style={{left:x,top:y,'--c':color,zIndex:i===id?2:1}}>

 {i===0&&loss?<div className="branch-view loss-view"><h2>{p.name}</h2><small>{identity.role} · {p.location}</small><h3>{identity.approach}</h3><AtlasLandscape/></div>
 :i===0?<button className="core" onClick={profileView}>
 <Orbit className="profile-mark" strokeWidth={1.6}/><b>{p.name}</b><span>{identity.role}</span><small>{identity.approach} <ArrowUpRight size={42}/></small></button>
 :i===2&&id===2?<Skills go={go} interact={()=>play(false)}/>
 :i===id?<Branch id={id} name={titles[i]} caption={captions[i]} interact={()=>play(false)}/>
 :<button className={i===3?"node experience-node":"node"} aria-label={name+' · '+captions[i]} onFocus={()=>highlight(i)} onBlur={()=>highlight(null)} onClick={()=>go(i)}><Icon/><b>{name}</b></button>}
 </div>)}
 </div></main>
 <div className="viewport-controls" style={{width:w/ui,height:h/ui,transform:`scale(${ui})`}}>
 <header>{focused?<button className="exit-focus" aria-label="Back to overview" aria-keyshortcuts="Escape" onClick={()=>{play(false);go(0)}}>
  <ArrowLeft size={18}/><span>Back to overview</span><kbd>Esc</kbd>
 </button>:<button onClick={()=>{play(false);go(0)}}><Orbit color="#67e8df"/>{identity.brand}</button>}<button className="theme-toggle" onClick={switchTheme} aria-label={light?'Switch to dark mode':'Switch to light mode'} title={light?'Dark mode':'Light mode'}>{light?<Moon size={19}/>:<Sun size={19}/>}</button><a href={p.github} aria-label="GitHub"><Github size={19}/></a><a href={p.resume}>Résumé <ArrowUpRight size={16}/></a></header>
 {focused&&<Overview id={id} go={jump}/>}
 {focused&&!flight&&<div className="directions" role="group" aria-label="Nearby sections">
 {Object.entries(neighbors(id)).map(([dir,{i}])=><button className={dir} key={dir} onClick={()=>jump(i)} style={{'--c':nodes[i][4]}}>
 <span>{arrows[dir]}</span>{nodes[i][0]}</button>)}
 </div>}
 <aside className="zoom-tools"><button aria-label="Zoom in" onClick={()=>zoom(1.2)}><Plus/></button><button aria-label="Zoom out" onClick={()=>zoom(1/1.2)}><Minus/></button><button aria-label="Show full brain" onClick={()=>{play(false);go(0)}}><Scan/></button></aside>
 <footer><Mouse size={17}/> {hover===null?"Drag or scroll to explore":captions[hover]}</footer>
 <nav aria-label="Portfolio tour" className="tour-dock">
  {focused&&<>
   <button disabled={!!flight} aria-label="Previous section" onClick={()=>{play(false);previous()}}><ArrowLeft/></button>
   <span className="tour-position" aria-live="polite">
    {!loss&&<small>{String(index+1).padStart(2,'0')} / {String(tour.length).padStart(2,'0')}</small>}
    {nodes[id][0]}
   </span>
  </>}
  {!loss&&<button className="play" aria-label={playing?'Pause automatic tour':'Play automatic tour'} title={playing?'Pause tour':'Auto tour'} onClick={()=>play(!playing)}>
   {playing?<Pause/>:<Play/>}
  </button>}
  <button disabled={!!flight} onClick={()=>{play(false);next()}}>
   {id===0?'Start tour':id===6?'Home':'Next'} <ArrowRight/>
  </button>
 </nav>
 </div>
 </div>
}
createRoot(document.getElementById('root')).render(<Atlas/>)
