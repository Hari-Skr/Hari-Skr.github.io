import ui from './content/atlas/AtlasLandscape.json'
import { useEffect, useRef, useState } from 'react'
import { decisions } from './data/atlasCopy'
import { Code2, PackageCheck, Pause, Play, Search, TestTube2, Workflow } from 'lucide-react'

const descentSegments = [
  'M150 118 C181.5 113.7 277.3 80 339 92',
  'M339 92 C400.7 104 494.8 163.7 520 190',
  'M520 190 C545.2 216.3 510 236.7 490 250',
  'M490 250 C470 263.3 415 266.7 400 270',
]

const terrainBands = [
  'M43 272 C32 190 89 110 199 70 C316 27 478 43 565 111 C651 178 631 296 537 366 C449 432 287 443 158 393 C91 367 49 322 43 272 Z',
  'M84 273 C75 205 125 138 219 103 C318 66 454 73 527 128 C598 182 582 278 504 336 C430 392 302 402 198 362 C137 339 90 306 84 273 Z',
  'M132 270 C126 218 165 166 239 137 C318 107 426 110 485 153 C543 195 532 264 472 308 C414 351 316 360 237 331 C184 312 137 291 132 270 Z',
  'M185 271 C180 233 210 195 265 174 C323 151 402 153 445 184 C487 214 480 258 437 290 C395 321 324 326 268 306 C229 292 189 283 185 271 Z',
  'M244 274 C241 246 263 220 302 205 C344 189 398 191 427 212 C456 233 451 260 422 281 C393 302 345 306 307 293 C280 284 247 283 244 274 Z',
  'M304 277 C302 259 316 243 342 233 C370 223 405 225 424 238 C442 252 439 268 420 282 C402 295 371 298 347 290 C330 285 306 285 304 277 Z',
  'M362 279 C361 269 370 260 385 255 C401 249 420 251 430 258 C440 265 438 273 428 281 C418 289 401 290 388 286 C379 283 363 284 362 279 Z',
]

// The same ramp connects the numbered stops to the controls below the plot.
const stepColor=i=>({ '--step': 'var(--depth-'+[0,1,3,5,6][i]+')' })
const checkpoints = [
  [150, 118, Search],
  [339, 92, Workflow],
  [520, 190, Code2],
  [490, 250, TestTube2],
  [400, 270, PackageCheck],
].map(([x,y,Icon],i)=>({x,y,Icon,step:decisions[i][0],detail:decisions[i][1]}))

// Preserve the main portfolio's contours, with independent playback for the graph.
const hold=3000
const travel=940
const squash=.74
export default function AtlasLandscape({moving}){
 const [index,setIndex]=useState(0)
 const [preview,setPreview]=useState(null)
 const [pinned,pin]=useState(null)
 const [paused,pause]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)
 const runner=useRef(null)
 const paths=useRef([])
 const elapsed=useRef(0)
 const active=preview??pinned??index
 const stoppedAt=preview??pinned??(paused?index:null)
 useEffect(()=>{
  if(moving)return
  const dot=runner.current
  if(stoppedAt!==null){
   dot.style.opacity=1
   const {x,y}=checkpoints[stoppedAt]
   dot.setAttribute('cx',x)
   dot.setAttribute('cy',y*squash)
   return
  }
  const lengths=paths.current.map(path=>path.getTotalLength())
  let frame,previous
  function tick(now){
   if(previous!==undefined)elapsed.current+=Math.min(80,now-previous)
   previous=now
   const segment=elapsed.current%(checkpoints.length*(hold+travel))
   const i=Math.floor(segment/(hold+travel))
   const progress=Math.max(0,(segment%(hold+travel)-hold)/travel)
   setIndex(i)
   const point=i===paths.current.length?checkpoints[i]:paths.current[i].getPointAtLength(lengths[i]*(1-Math.cos(Math.PI*progress))/2)
   dot.setAttribute('cx',point.x)
   dot.setAttribute('cy',point.y*squash)
   dot.style.opacity=i===paths.current.length?1-progress:1
   frame=requestAnimationFrame(tick)
  }
  frame=requestAnimationFrame(tick)
  return ()=>cancelAnimationFrame(frame)
 },[stoppedAt,moving])
 function handlers(i){
  return {
   onMouseEnter:()=>setPreview(i),
   onMouseLeave:()=>setPreview(null),
   onFocus:()=>setPreview(i),
   onBlur:()=>setPreview(null),
   onClick:()=>{elapsed.current=i*(hold+travel);setIndex(i);pin(pinned===i?null:i);setPreview(null)},
   'aria-pressed':pinned===i
  }
 }
 return <div className="process">
  <svg viewBox="0 0 640 330" aria-label={ui.diagram}>
   <g transform={`scale(1 ${squash})`}>
    <path className="terrain-grid" fill="none" d="M25 78H616 M25 166H616 M25 254H616 M25 342H616 M82 31V389 M190 31V389 M298 31V389 M406 31V389 M514 31V389"/>
    {terrainBands.map((d,i)=><g key={d} style={{color:'var(--depth-'+i+')'}}>
     {/* Cut the next contour out of each fill so adjacent colors stay distinct. */}
     <path d={d+(terrainBands[i+1]??'')} fillRule="evenodd" fill="currentColor" fillOpacity={.1+i*.04}/>
     <path d={d} className="terrain-band" stroke="currentColor" strokeOpacity={.55+i*.06} fill="none"/>
    </g>)}
    {descentSegments.map((d,i)=><path key={d} d={d} ref={el=>{paths.current[i]=el}} fill="none" className="descent-segment"/>)}
   </g>
   {checkpoints.map(({x,y,step},i)=><g key={step} style={stepColor(i)} transform={`translate(${x} ${y*squash})`} className={'terrain-checkpoint '+(active===i?'is-active':'')}>
    <circle className="checkpoint-halo" r="18"/><circle className="checkpoint-shell" r="10"/>
    <circle className="checkpoint-core" r="3.5"/>
    <text y={i===4?38:-23}>0{i+1}</text>
   </g>)}
   <circle className="terrain-runner" ref={runner} cx={checkpoints[0].x} cy={checkpoints[0].y*squash} r="6"/>
  </svg>
  <div className="plot-hits">
   {checkpoints.map(({step,x,y},i)=><button key={step} aria-label={step} style={{left:x/640*100+'%',top:y*squash/330*100+'%'}} {...handlers(i)}/>)}
  </div>
  <p className="process-detail">{checkpoints[active].detail}</p>
  <div className="landscape-steps">
   {checkpoints.map(({step,Icon},i)=><button key={step} style={stepColor(i)} className={active===i?'is-active':''} {...handlers(i)}><Icon size={17}/>{step}</button>)}
   <button aria-label={paused||pinned!==null?ui.resume:ui.pause} onClick={()=>{pause(!paused&&pinned===null);pin(null);setPreview(null)}}>{paused||pinned!==null?<Play size={18}/>:<Pause size={18}/>}</button>
  </div>
 </div>
}
