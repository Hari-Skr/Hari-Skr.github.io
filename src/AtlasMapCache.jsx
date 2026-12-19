import {useEffect,useLayoutEffect,useRef} from 'react'

// The overview and focused map have different fields, wires and node markers.
// Cap the two bitmap buffers at about 13 MiB of RGBA pixels combined.
const width=2640
const height=2112
const pixelWidth=1440
const pixelHeight=pixelWidth*height/width

function snapshotSource(roads){
 const svg=roads.cloneNode(true)
 svg.setAttribute('viewBox',[-width/2,-height/2,width,height].join(' '))
 svg.setAttribute('width',pixelWidth)
 svg.setAttribute('height',pixelHeight)
 svg.setAttribute('fill','none')
 // A standalone SVG image has no access to the page's theme rules. Resolve
 // those on the resting graph and leave the local gradient and clip IDs intact.
 const selector='g,polyline,circle,path'
 const originals=roads.querySelectorAll(selector)
 svg.querySelectorAll(selector).forEach((element,index)=>{
  if(element.matches('.pulse,.spark')){
   element.remove()
   return
  }
  const style=getComputedStyle(originals[index])
  for(const property of ['opacity','fill','stroke','stroke-width','stroke-dasharray','stroke-linecap','filter']){
   element.style.setProperty(property,style.getPropertyValue(property))
  }
 })
 return new XMLSerializer().serializeToString(svg)
}

async function prepareBitmap(canvas,roads){
 const image=new Image()
 image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(snapshotSource(roads))
 await image.decode()
 if(!canvas.isConnected)return
 canvas.width=pixelWidth
 canvas.height=pixelHeight
 const context=canvas.getContext('2d')
 if(!context)throw new Error('Canvas unavailable')
 context.drawImage(image,0,0)
 canvas.dataset.ready='true'
}

function MapLayer({prepare,travel}){
 const ref=useRef(null)
 useEffect(()=>{
  const canvas=ref.current
  function discard(){
   delete canvas.dataset.active
   canvas.dataset.ready='failed'
  }
  canvas.addEventListener('contextlost',discard)
  return ()=>canvas.removeEventListener('contextlost',discard)
 },[])
 useEffect(()=>{
  const canvas=ref.current
  if(!prepare||canvas.dataset.ready||matchMedia('(prefers-reduced-motion: reduce)').matches)return
  function capture(){
   const roads=canvas.parentElement?.querySelector('.roads')
   if(!roads||canvas.dataset.ready)return
   canvas.dataset.ready='pending'
   prepareBitmap(canvas,roads).catch(()=>{
    // Decoding can fail or be blocked. Keep the live map for this theme.
    canvas.dataset.ready='failed'
   })
  }
  if(window.requestIdleCallback){
   const task=window.requestIdleCallback(capture,{timeout:600})
   return ()=>window.cancelIdleCallback(task)
  }
  const timer=setTimeout(capture,100)
  return ()=>clearTimeout(timer)
 },[prepare])

 // Choose once per trip. A late decode must never swap layers mid-animation.
 useLayoutEffect(()=>{
  const canvas=ref.current
  if(!travel||canvas.dataset.ready!=='true')return
  canvas.dataset.active='true'
  return ()=>{delete canvas.dataset.active}
 },[travel])

 return <canvas ref={ref} className="map-cache" aria-hidden="true"
  style={{width,height,left:-width/2,top:-height/2}}/>
}

export default function AtlasMapCache({focused,trip,hover}){
 const betweenSections=focused&&!!trip&&!trip.back
 return <>
  <MapLayer prepare={!trip&&!focused&&hover===null} travel={!!trip&&!betweenSections}/>
  <MapLayer prepare={!trip&&focused} travel={betweenSections}/>
 </>
}
