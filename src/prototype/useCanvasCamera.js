import { useEffect, useRef, useState } from 'react'

const home = { x:0, y:0, zoom:1 }

function zoomAt(camera, factor, x, y) {
  const zoom = Math.max(.45, Math.min(2, camera.zoom * factor))
  const ratio = zoom / camera.zoom
  return { x:x - (x-camera.x)*ratio, y:y - (y-camera.y)*ratio, zoom }
}

function gesture(points) {
  const [a,b] = [...points.values()]
  return b ? { x:(a.x+b.x)/2, y:(a.y+b.y)/2, span:Math.hypot(b.x-a.x,b.y-a.y) } : a
}

export function useCanvasCamera(viewport, disabled) {
  const [camera, setCamera] = useState(home)
  const [dragging, setDragging] = useState(false)
  const pointers = useRef(new Map())

  useEffect(() => {
    const el = viewport.current
    if (!el || disabled) return
    function wheel(event) {
      event.preventDefault()
      const rect = el.getBoundingClientRect()
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? el.clientHeight : 1
      if (event.ctrlKey || event.metaKey) {
        setCamera(c => zoomAt(c, Math.exp(-event.deltaY * unit * .009), event.clientX-rect.left, event.clientY-rect.top))
      } else {
        setCamera(c => ({ ...c, x:c.x-unit*(event.shiftKey ? event.deltaY : event.deltaX), y:c.y-unit*(event.shiftKey ? 0 : event.deltaY) }))
      }
    }
    el.addEventListener('wheel',wheel,{passive:false})
    return () => el.removeEventListener('wheel',wheel)
  }, [viewport,disabled])

  function down(e) {
    if (disabled || e.button !== 0 || e.target.closest('button,a,.map-chip,.wire-target')) return
    e.currentTarget.focus({preventScroll:true})
    e.currentTarget.setPointerCapture(e.pointerId)
    pointers.current.set(e.pointerId,{x:e.clientX,y:e.clientY})
    setDragging(true)
  }
  function move(e) {
    const points = pointers.current
    if (!points.has(e.pointerId)) return
    const before = gesture(points)
    points.set(e.pointerId,{x:e.clientX,y:e.clientY})
    const after = gesture(points)
    const rect = viewport.current.getBoundingClientRect()
    setCamera(c => {
      const next = before.span && after.span ? zoomAt(c,after.span/before.span,before.x-rect.left,before.y-rect.top) : c
      return {...next,x:next.x+after.x-before.x,y:next.y+after.y-before.y}
    })
  }
  function end(e) {
    pointers.current.delete(e.pointerId)
    setDragging(pointers.current.size > 0)
  }
  function zoom(factor) {
    const el = viewport.current
    if (el) setCamera(c => zoomAt(c,factor,el.clientWidth/2,el.clientHeight/2))
  }
  function reset() {
    pointers.current.clear()
    setDragging(false)
    setCamera(home)
  }
  function reveal(x, halfWidth) {
    const el = viewport.current
    if (!el) return
    const right = el.clientWidth - 16
    setCamera(c => {
      const left = c.x + (x-halfWidth)*c.zoom, end = c.x + (x+halfWidth)*c.zoom
      return {...c, x:c.x + (left < 16 ? 16-left : Math.min(0,right-end))}
    })
  }
  function key(e) {
    if (disabled || e.target !== e.currentTarget) return
    const arrows = {ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,60],ArrowDown:[0,-60]}
    if (arrows[e.key]) {
      e.preventDefault()
      const [x,y] = arrows[e.key]
      setCamera(c=>({...c,x:c.x+x,y:c.y+y}))
    } else if (e.key==='+' || e.key==='=') zoom(1.2)
    else if (e.key==='-') zoom(1/1.2)
    else if (e.key==='0') reset()
  }
  return {camera,zoom,reset,reveal,dragging,events:{onPointerDown:down,onPointerMove:move,onPointerUp:end,onPointerCancel:end,onLostPointerCapture:end,onKeyDown:key}}
}
