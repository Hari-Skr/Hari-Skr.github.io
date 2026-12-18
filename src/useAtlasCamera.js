import {useLayoutEffect, useRef} from 'react'

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const mix = (a,b,t) => a + (b-a)*t
const logMix = (a,b,t) => Math.exp(mix(Math.log(a),Math.log(b),t))
const ease = t => t*t*(3-2*t)

// The graph paths are static. Cache arc-length samples in both directions.
const samples=new WeakMap()
function sample(path){
  const d=path.getAttribute('d')
  const cached=samples.get(path)
  if(cached?.d===d)return cached
  const size=path.getTotalLength()
  const count=48
  const points=Array.from({length:count+1},(_,j)=>path.getPointAtLength(size*j/count))
  const data={size,points,backward:[...points].reverse(),d}
  samples.set(path,data)
  return data
}

export function measureRoute(trip,edges,paths){
  let length=0
  const segments=trip.slice(1).map((b,i)=>{
    const a=trip[i]
    const key=edges.findIndex(pair=>pair.includes(a)&&pair.includes(b))
    const path=paths[key]
    const reverse=edges[key][0]!==a
    const track=sample(path)
    const {size}=track
    const points=reverse?track.backward:track.points
    const start=length
    length+=size
    return {path,points,reverse,start,end:length,size,d:track.d}
  })
  function at(distance){
    const d=Math.max(0,Math.min(length,distance))
    const segment=segments.find(s=>s.end>=d)??segments.at(-1)
    const f=Math.min(1,(d-segment.start)/segment.size)
    const points=segment.points
    const n=f*(points.length-1)
    const i=Math.min(points.length-2,Math.floor(n))
    return {segment,f,x:mix(points[i].x,points[i+1].x,n-i),y:mix(points[i].y,points[i+1].y,n-i)}
  }
  return {length,at}
}

// A camera uses world coordinates, an absolute scale and an anchor in screen pixels.
export function useAtlasCamera({width,height,fit,focusScale,mobile,ui,focused,id,nodes,onFlight}){
  const board=useRef(null)
  const trace=useRef(null)
  const dot=useRef(null)
  const frame=useRef(0)
  const current=useRef(null)
  const target=useRef(null)
  const mode=useRef(null)
  const edge=useRef(null)
  const home={x:0,y:174,scale:fit,anchor:height*.49}
  const focus=i=>({x:nodes[i][1],y:nodes[i][2],scale:focusScale,anchor:height*(mobile ? .5 : .46)})

  function paint(view){
    current.current=view
    const {x,y,scale,anchor}=view
    board.current.style.transform=`translate3d(${-x*scale}px,${anchor-y*scale}px,0) scale(${scale})`
  }

  function clearTrail(){
    if(edge.current){
      edge.current.removeAttribute('data-travel')
      edge.current=null
    }
    trace.current.style.display='none'
    dot.current.style.display='none'
  }

  function startMotion(kind){
    mode.current=kind
    board.current.dataset.motion=kind
    // Freeze ambient pulses while the camera is moving. The route marker is independent.
    trace.current.ownerSVGElement.pauseAnimations?.()
  }

  function stop(){
    cancelAnimationFrame(frame.current)
    if(mode.current==='flight'){
      clearTrail()
      onFlight(false)
    }
    if(mode.current)trace.current.ownerSVGElement.unpauseAnimations?.()
    mode.current=null
    target.current=null
    board.current.removeAttribute('data-motion')
  }

  useLayoutEffect(()=>{
    paint(focused?focus(id):home)
    return ()=>cancelAnimationFrame(frame.current)
    // A section change is committed only after the camera reaches its destination.
  },[width,height,focused,id])

  function travel(route,to,openProfile,finish){
    stop()
    const start=current.current
    const end=to===0&&!openProfile?home:focus(to)
    function settle(){
      paint(end)
      stop()
      finish()
    }
    if(reduced()){settle();return}
    const distance=route?.length??Math.hypot(start.x-end.x,start.y-end.y)
    const duration=Math.min(1650,620+distance*.37)
    const pullback=route&&focused&&to!==0?Math.min(.62,distance/3200):0
    const origin=route?.at(0)
    const last=route?.at(distance)
    let started
    startMotion('flight')
    onFlight(true)
    function tick(now){
      started??=now
      const t=Math.min(1,(now-started)/duration)
      if(t===1){settle();return}
      const u=ease(t)
      let x=mix(start.x,end.x,u)
      let y=mix(start.y,end.y,u)
      if(route){
        const d=u*distance
        const point=route.at(d)
        // Ease the camera around junctions while the marker stays on the wire.
        const radius=Math.min(110,d,distance-d)
        const before=route.at(d-radius)
        const after=route.at(d+radius)
        x=(before.x+point.x*2+after.x)/4+mix(start.x-origin.x,end.x-last.x,u)
        y=(before.y+point.y*2+after.y)/4+mix(start.y-origin.y,end.y-last.y,u)
        const {path,reverse}=point.segment
        if(edge.current!==path){
          edge.current?.removeAttribute('data-travel')
          edge.current=path
          path.setAttribute('data-travel','true')
          trace.current.setAttribute('d',point.segment.d)
          trace.current.style.display=''
          dot.current.style.display=''
        }
        trace.current.style.strokeDashoffset=(reverse?-1:1)*(1-point.f)
        dot.current.setAttribute('transform',`translate(${point.x} ${point.y})`)
      }
      paint({x,y,anchor:mix(start.anchor,end.anchor,u),
        scale:logMix(start.scale,end.scale,u)*(1-pullback*Math.sin(Math.PI*t)**2)})
      frame.current=requestAnimationFrame(tick)
    }
    frame.current=requestAnimationFrame(tick)
  }

  // Repeated clicks and wheel events retarget one loop without restarting easing.
  function glide(view){
    if(mode.current==='flight')stop()
    if(reduced()){stop();paint(view);return}
    target.current=view
    if(mode.current==='glide')return
    startMotion('glide')
    let previous=performance.now()
    function tick(now){
      const dt=Math.max(0,now-previous)
      previous=now
      const a=1-Math.exp(-dt/72)
      const from=current.current,to=target.current
      if(Math.abs(from.scale/to.scale-1)<.0005&&Math.hypot(to.x-from.x,to.y-from.y)*to.scale<.2){
        paint(to)
        stop()
        return
      }
      paint({x:mix(from.x,to.x,a),y:mix(from.y,to.y,a),anchor:mix(from.anchor,to.anchor,a),scale:logMix(from.scale,to.scale,a)})
      frame.current=requestAnimationFrame(tick)
    }
    frame.current=requestAnimationFrame(tick)
  }

  function pan(dx,dy,direct=false){
    if(direct)stop()
    const base=target.current??current.current
    const next={...base,x:Math.max(-1400,Math.min(1400,base.x+dx/base.scale)),
      y:Math.max(-1150,Math.min(1560,base.y+dy/base.scale))}
    if(direct)paint(next)
    else glide(next)
  }
  function zoom(factor,overview){
    const base=target.current??current.current
    const first=!focused&&base.scale===fit&&factor===1.2
    const scale=Math.max(fit,Math.min(2.2*ui,base.scale*(first?1.06:factor)))
    if(focused&&factor<1&&scale<=fit*1.35){
      if(mode.current!=='flight')overview()
      return
    }
    let y=base.y
    if(!focused&&scale===fit&&base.scale<=fit*1.21)y=home.y
    if(first&&Math.abs(y-home.y)<1){
      const reserve=ui*(mobile?96:18)
      y=Math.max(y,nodes[6][2]+(mobile?213:181)-(height*.51-reserve)/scale)
    }
    glide({...base,y,scale})
  }
  return {board,trace,dot,travel,pan,zoom,stop,moving:()=>mode.current!==null}
}
