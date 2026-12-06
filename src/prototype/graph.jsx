import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, ArrowLeft, ChartNoAxesCombined, Mail, BadgeCheck, BookOpen, BriefcaseBusiness, GitFork, GraduationCap, School, Network, Layers, Maximize, Minus, Plus, Waypoints } from 'lucide-react'
import { useCanvasCamera } from './useCanvasCamera'
import { detailGroups } from './detailGroups'
import DetailNodes from './DetailNodes'
import { OpeningPage } from '../components/Hero'
import UndergraduateStage from '../components/journey/UndergraduateStage'
import ExperienceStage from '../components/journey/ExperienceStage'
import CredentialsStage from '../components/journey/CredentialsStage'
import LinearLayerStage from '../components/journey/LinearLayerStage'
import Footer from '../components/Footer'
import { profile, schoolResults } from '../data/portfolio'
import '../styles/index.css'
import './graph.css'

const stops = {
  intro: { title: 'Who am I?', note: profile.role, x: 350, y: -220, icon: ChartNoAxesCombined, view: OpeningPage },
  schooling: { title: 'Education', note: '', x: 350, y: 580, icon: BookOpen },
  tenth: { title: schoolResults.tenth.label, x: -790, y: 170, icon: School },
  twelfth: { title: schoolResults.twelfth.label, x: -790, y: 1000, icon: School },
  degree: { title: 'Undergraduate', x: 1490, y: 160, icon: GraduationCap, view: UndergraduateStage },
  fork: { title: 'Alongside my degree', note: 'Coursework and independent projects during college.', x: 350, y: 1300, icon: GitFork },
  certs: { title: 'Certifications', note: 'Credentials and coursework', x: -435, y: 1740, icon: BadgeCheck, view: CredentialsStage },
  skills: { title: 'Skills & projects', note: 'Deep learning, backend systems, and the software I build', x: 735, y: 1740, icon: Network, view: LinearLayerStage },
  contact: { title: 'Reach me', note: '', x: 330, y: 2900, icon: Mail, view: Footer },
  work: { title: 'Professional experience', note: '', x: 120, y: 2320, icon: BriefcaseBusiness, view: ExperienceStage },
}
const branches = ['certs', 'skills']
const edges = [
  ['intro', 'schooling'], ['schooling', 'tenth'], ['schooling', 'twelfth'],
  ['schooling', 'degree'], ['schooling', 'fork'],
  ...branches.flatMap(id => [['fork', id], [id, 'work']]), ['work', 'contact'],
]

// Both the trace and the camera use the same five-segment circuit path.
function tracePoints(a, b) {
  if (a === stops.schooling) {
    const bend = Math.min(Math.abs(b.x - a.x), Math.abs(b.y - a.y))
    return [a, { x: a.x + Math.sign(b.x - a.x) * bend, y: b.y }, b]
  }
  const middle = (a.y + b.y) / 2
  const bend = Math.min(Math.abs(b.x - a.x) / 2, Math.abs(b.y - a.y) / 4)
  const dx = Math.sign(b.x - a.x) * bend
  const dy = Math.sign(b.y - a.y) * bend
  return [a, { x: a.x, y: middle - dy }, { x: a.x + dx, y: middle },
    { x: b.x - dx, y: middle }, { x: b.x, y: middle + dy }, b]
}

function road(a, b) {
  return tracePoints(a, b).map(({ x, y }, i) => `${i ? 'L' : 'M'}${x},${y}`).join(' ')
}

function position(points, t) {
  const lengths = points.slice(1).map((p, i) => Math.hypot(p.x - points[i].x, p.y - points[i].y))
  let distance = lengths.reduce((sum, n) => sum + n, 0) * t
  for (const [i, length] of lengths.entries()) {
    if (length && distance <= length) {
      const f = distance / length
      return { x: points[i].x + f * (points[i + 1].x - points[i].x),
        y: points[i].y + f * (points[i + 1].y - points[i].y) }
    }
    distance -= length
  }
  return points.at(-1)
}

function RouteOverview({ visit, active, places, edges }) {
  const coordinates = { intro: [320,32], schooling: [295,118], tenth: [110,72], twelfth: [110,180],
    degree: [455,90], fork: [320,210], certs: [140,275], skills: [490,275],
    work: [320,340], contact: [320,406] }
  const point = id => ({ x: coordinates[id][0], y: coordinates[id][1] })
  return <svg className="atlas-overview" viewBox="0 0 640 450" aria-label="Full journey graph">
    {edges.map(([from, to]) => <path key={from + to} d={road(point(from), point(to))} />)}
    {Object.entries(detailGroups).flatMap(([parent, items]) => items.map((item, i) => {
      const center = point(parent)
      const x = center.x + (parent === 'degree' || i ? 1 : -1) * (35 + 16 * i)
      const y = center.y + (parent === 'intro' ? 1 : -1) * (14 + 12 * i)
      return <g key={parent + item.label} role="button" tabIndex="0" aria-label={item.label}
        onClick={()=>visit(parent,item.label)}
        onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();visit(parent,item.label)}}}>
        <title>{item.label}</title><path d={`M${center.x} ${center.y}L${x} ${y}`} style={{stroke:'#a7a1b3',strokeDasharray:'2 3'}}/>
        <circle cx={x} cy={y} r="5" fill="#c2b3d3"/><circle cx={x} cy={y} r="11" fill="transparent" stroke="none"/>
      </g>
    }))}
    {Object.entries(places).map(([id, p]) => {
      const { x, y } = point(id)
      return <g key={id} transform={`translate(${x} ${y})`} role="button" tabIndex="0"
        aria-label={`Travel to ${p.title}`} onClick={() => visit(id)}
        onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); visit(id) } }}>
        <circle r="10" fill={active === id ? '#c6fb85' : '#21342d'} />
        <rect x="-88" y="-13" width="176" height="42" fill="transparent" />
        <text y="25" textAnchor="middle">{p.title}</text>
      </g>
    })}
  </svg>
}

function neighbors(id) {
  return edges.filter(edge => edge.includes(id)).map(([a, b]) => a === id ? b : a)
}

// Overview jumps follow the same roads as individual branch choices.
function itinerary(start, end) {
  const queue = [[start]], seen = new Set([start])
  for (const path of queue) {
    if (path.at(-1) === end) return path
    for (const id of neighbors(path.at(-1))) {
      if (!seen.has(id)) { seen.add(id); queue.push([...path, id]) }
    }
  }
  return []
}

function routeLabel(a, b, w, h, origin) {
  const points = edgePoints(a, b)
  // Place the control on the visible portion of the actual wire.
  const margin = Math.min(138, w * .28)
  const limitY = Math.min(270, h * .30)
  let point = stops[a]
  for (let i = 1; i <= 64; i++) {
    const candidate = position(points, i / 64)
    if (Math.abs(candidate.x - stops[a].x) > 330 || origin + candidate.x - stops[a].x < margin || origin + candidate.x - stops[a].x > w - margin || Math.abs(candidate.y - stops[a].y) > limitY) break
    point = candidate
  }
  // At the left edge, lift a short return label clear of the station glyph.
  if (Math.hypot(point.x - stops[a].x, point.y - stops[a].y) < 110) {
    return {left: (100 * origin / w) + '%', top:stops[b].y < stops[a].y ? '22%' : '78%'}
  }
  return { left: (100 * (origin + point.x - stops[a].x) / w) + '%',
    top: (50 + 100 * (point.y - stops[a].y) / h) + '%' }
}

function edgePoints(a, b) {
  return edges.some(([from, to]) => from === a && to === b)
    ? tracePoints(stops[a], stops[b]) : tracePoints(stops[b], stops[a]).reverse()
}

// Reserve each station's maximum branch depth so inspecting a node never moves it.
function treeDepth(nodes = []) {
  return nodes.reduce((depth, node) => Math.max(depth, 1 + treeDepth(node.children)), 0)
}
const stationDepth = Object.fromEntries(Object.entries(detailGroups).map(([id,nodes])=>[id,treeDepth(nodes)]))

const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export default function PortfolioAtlas() {
  const entry = location.hash === '#undergraduate' ? 'degree' : 'intro'
  const [active, setActive] = useState(entry)
  const [highlight, setHighlight] = useState(null)
  const [detail, setDetail] = useState(null)
  const [expanded, setExpanded] = useState(null)
  const [moving, setMoving] = useState(false)
  const [page, setPage] = useState(location.hash === '#undergraduate' ? entry : null)
  const iris = useRef(null), closeTimer = useRef(null)
  const [size, setSize] = useState({ w: innerWidth, h: innerHeight })
  const world = useRef(null), signal = useRef(null), dialog = useRef(null)
  const layer = useRef(null), graph = useRef(null)
  const frame = useRef(0), traveling = useRef(false)
  const pageTrigger = useRef(null)
  const viewport = useRef(null), inspector = useRef(null)
  const navigation = useCanvasCamera(viewport, moving || Boolean(page))
  const {camera} = navigation
  const scale = Math.min(1.06, Math.max(.67, size.w / 900), size.h / 590)
  const wide = size.w >= 1300
  // Geometry is based on the station, never on whether a hover card is open.
  const fieldWidth = size.w, fieldHeight = size.h
  const depth = stationDepth[active] ?? 0
  const bilateral = detailGroups[active]?.some(node => node.side === -1)
  const previewWidth = wide ? Math.min(340, size.w * .25) : 0
  const usableWidth = size.w - previewWidth - (wide ? 64 : 24)
  const pitch = Math.min(238, Math.max(188, (usableWidth - 270) / Math.max(1, depth)))
  const canvasWidth = Math.max(fieldWidth, 160 + depth * pitch + 130)
  const origin = bilateral ? usableWidth / 2 : depth > 2 ? Math.max(142, (usableWidth - depth * pitch) / 2) : depth ? usableWidth * .43 : size.w * .48
  const w = canvasWidth / scale, h = fieldHeight / scale
  const stop = stops[active]
  const choices = neighbors(active)
  const previewId = highlight
  const previewStop = stops[previewId]
  const result = schoolResults[previewId]
  const stationPreview = previewStop && { kind: 'Journey', title: previewStop.title,
    text: result ? result.score + ' · ' + result.achievement : previewStop.note || ({
      schooling: 'School results, undergraduate studies and academic recognition.',
      degree: 'B.Tech in Computer Science at Amrita Vishwa Vidyapeetham.',
      work: 'Explore my roles at METRO and Doctreen.', contact: profile.email,
    })[previewId], detail: result && result.subjects }
  function inspectStop(id) { setDetail(null); setHighlight(id) }
  const View = page && stops[page].view

  useEffect(() => {
    const resize = () => setSize({ w: innerWidth, h: innerHeight })
    window.addEventListener('resize', resize)
    return () => { window.removeEventListener('resize', resize); cancelAnimationFrame(frame.current) }
  }, [])

  useLayoutEffect(() => {
    if (!page) {
      if (pageTrigger.current) {
        const target = pageTrigger.current
        const focusTarget = target.isConnected && graph.current.contains(target) ? target : graph.current
        focusTarget.focus({ preventScroll:true })
        pageTrigger.current = null
      }
      return
    }
    const el = layer.current
    el.querySelectorAll('[data-reveal]').forEach(node => { node.dataset.visible = 'true' })
    el.querySelector('button')?.focus({ preventScroll: true })
    const radius = Math.ceil(Math.hypot(innerWidth, innerHeight))
    iris.current = el.animate([0, radius].map(r => ({ clipPath: `circle(${r}px at 50% 50%)` })), {
      duration: reduceMotion() ? 0 : 540, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'both',
    })
    return () => {
      iris.current.cancel()
      clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
  }, [page])

  function closePage() {
    if (closeTimer.current !== null) return
    if (!pageTrigger.current) pageTrigger.current = graph.current
    const animation = iris.current
    const duration = reduceMotion() ? 0 : Number(animation.currentTime)
    animation.reverse()
    animation.onfinish = () => setPage(null)
    closeTimer.current = setTimeout(() => setPage(null), duration + 32)
  }

  function openPage(id) {
    pageTrigger.current = document.activeElement
    setPage(id)
  }

  function visit(id, initialDetail = null) {
    if (traveling.current || page) return
    if (dialog.current.open) dialog.current.close()
    setExpanded(initialDetail)
    setDetail(initialDetail)
    const path = itinerary(active, id)
    if (path.length < 2) { if (!initialDetail && stops[id].view) openPage(id); return }
    navigation.reset()
    traveling.current = true
    setMoving(true)
    function leg(index) {
      const from = path[index], to = path[index + 1]
      setHighlight(to)
      const points = edgePoints(from, to)
      const start = performance.now()
      function paint(now) {
        const t = reduceMotion() ? 1 : Math.min(1, (now - start) / 780)
        const eased = t * t * (3 - 2 * t)
        const camera = position(points, eased)
        const pulse = position(points, Math.min(1, eased + .08 * Math.sin(Math.PI * t)))
        world.current.setAttribute('transform', `translate(${-camera.x} ${-camera.y})`)
        signal.current.setAttribute('transform', `translate(${pulse.x-camera.x} ${pulse.y-camera.y})`)
        if (t < 1) { frame.current = requestAnimationFrame(paint); return }
        setActive(to)
        if (index + 2 < path.length) { leg(index + 1); return }
        traveling.current = false
        setMoving(false)
        setHighlight(schoolResults[to] ? to : null)
        graph.current.focus({ preventScroll:true })
        if (!initialDetail && stops[to].view) openPage(to)
      }
      frame.current = requestAnimationFrame(paint)
    }
    leg(0)
  }

  return <main className="atlas click-atlas">
    <div className={'atlas-screen' + (location.hash === '#journey' ? ' journey-entry' : '')} inert={Boolean(page)} ref={graph} tabIndex={-1} aria-label={stop.title}>
      <div className="journey-scene">
        <div className="graph-window" ref={viewport} {...navigation.events} tabIndex={0} role="region"
          aria-label="Graph canvas. Drag to pan, or use arrow keys. Plus and minus zoom, zero resets."
          data-dragging={navigation.dragging} style={{width:fieldWidth,height:fieldHeight,
            backgroundSize:`${32*camera.zoom}px ${32*camera.zoom}px`,backgroundPosition:`${camera.x}px ${camera.y}px`}}>
        <div className="graph-field" style={{width:canvasWidth,height:fieldHeight,'--station-x':origin+'px',transform:`translate(${camera.x}px,${camera.y}px) scale(${camera.zoom})`}}>
        <svg className="atlas-map" viewBox={`${-origin/scale} ${-h/2} ${w} ${h}`} aria-hidden="true">
          <defs><radialGradient id="node-face"><stop stopColor="#443d4a"/><stop offset="1" stopColor="#23232d"/></radialGradient></defs>
          <g ref={world} transform={`translate(${-stop.x} ${-stop.y})`}>
            {edges.map(([from,to]) => {
              const connected = from === active || to === active
              const target = from === active ? to : from
              const path = road(stops[from],stops[to])
              return <g key={from+to} className={'map-wire' + (connected ? ' connected' : '') + (connected && highlight === target ? ' lit' : '')}>
                <path d={path} className="wire-casing"/>
                <path d={path} className="wire-current" style={{animationDirection:to === active ? 'reverse' : 'normal'}}/>
                {connected && !moving && <path className="wire-target" d={path}
                  onPointerEnter={()=>inspectStop(target)}  onClick={()=>visit(target)}/>}
              </g>
            })}
            {Object.entries(stops).map(([id,p]) => {
              const Glyph = p.icon
              return <g key={id} transform={`translate(${p.x} ${p.y}) scale(1.36)`} className="map-chip" onPointerEnter={()=>{if(!moving)inspectStop(id)}} data-active={id === active}
                onClick={()=>{if (!moving && id !== active) visit(id); else if (!moving && p.view) openPage(id)}}>
                <path d="M-48 -63H40L63 -40V46L46 63H-40L-63 40V-47Z"/>
                <path className="chip-inset" d="M-43 -55H37L55 -37V41L41 55H-37L-55 37V-43Z"/>
                <Glyph x="-22" y="-22" width="44" height="44"/>
              </g>
            })}
          </g>
          <g ref={signal} opacity={moving ? 1 : 0}><circle r="12" fill="#ffc49944"/><circle r="5" fill="#ffdfbd"/></g>
        </svg>

        {!moving && <>
          <div className="station-title"><h1>{stop.title}</h1>
            {stop.view && <button onClick={()=>openPage(active)}>{({ intro: 'Open profile', work: 'Explore experience', skills: 'Explore neural stack' })[active] ?? 'Open page'} <ArrowUpRight size={14}/></button>}
          </div>
          <nav aria-label={`Paths from ${stop.title}`} className="edge-choices">
            {choices.map(id => {
              const target = stops[id], Glyph = target.icon
              return <button key={id} style={routeLabel(active,id,w,h,origin/scale)} data-lit={highlight===id}
                onPointerEnter={()=>inspectStop(id)}
                onFocus={()=>inspectStop(id)}  onClick={()=>visit(id)}>
                <Glyph size={15}/><span>{target.title}</span>
              </button>
            })}
          </nav>
          <DetailNodes selected={detail} setSelected={setDetail} expanded={expanded} setExpanded={setExpanded} columnWidth={pitch} key={active} station={active} width={canvasWidth} height={fieldHeight} origin={origin} reveal={navigation.reveal} inspector={inspector} stationPreview={stationPreview} clearHighlight={()=>setHighlight(null)}/>
        </>}
        </div>
        </div>
        <div className="knowledge-inspector" ref={inspector} style={wide ? {right:32,top:110,bottom:90,width:previewWidth} : {bottom:68,left:12,right:12,maxHeight:"35dvh"}}/>
        <div className="canvas-tools" style={{bottom:20}} role="group" aria-label="Canvas navigation">
          <button disabled={moving || camera.zoom<=.45} onClick={()=>navigation.zoom(1/1.2)} aria-label="Zoom out"><Minus size={16}/></button>
          <output aria-label="Zoom level">{Math.round(camera.zoom*100)}%</output>
          <button disabled={moving || camera.zoom>=2} onClick={()=>navigation.zoom(1.2)} aria-label="Zoom in"><Plus size={16}/></button>
          <button className="canvas-reset" disabled={moving} onClick={navigation.reset} title="Reset canvas view" aria-label="Reset canvas view"><Maximize size={16}/></button>
        </div>
        <header className="atlas-header"><a href="/"><ArrowLeft size={16}/>Portfolio overview</a><span className="canvas-document"><Waypoints size={16}/>Knowledge graph</span><button disabled={moving} onClick={()=>dialog.current.showModal()}><Layers size={16}/> Full graph</button></header>
        <span className="sr-only" role="status">{moving ? 'Traveling' : stop.title}</span>
      </div>
    </div>
    {page && <section ref={layer} className="iris-page" aria-label={stops[page].title} onKeyDown={e=>{if(e.key==='Escape')closePage()}}>
      <button className="iris-back" onClick={closePage}><ArrowLeft size={16}/> Back to journey</button>
      <div className={'chapter-content chapter-'+page}>
        {page === 'intro' ? <OpeningPage onExplore={closePage}/> : <View/>}
      </div>
    </section>}
    <dialog className="atlas-dialog" data-panel="overview" ref={dialog} aria-label="Full graph">
      <header><strong>Full graph</strong><button onClick={()=>dialog.current.close()}><ArrowLeft size={16}/>Back to journey</button></header>
      <RouteOverview visit={visit} active={active} places={stops} edges={edges}/>
    </dialog>
  </main>
}
