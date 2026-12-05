import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ChartNoAxesCombined, Mail, BadgeCheck, BookOpen, BriefcaseBusiness, GitFork, Medal, Network, Layers, Route, UserRound } from 'lucide-react'
import HeroLossLandscape from '../components/HeroLossLandscape'
import NodePreview from './NodePreview'
import AboutStage from '../components/journey/AboutStage'
import EducationStage from '../components/journey/EducationStage'
import ExperienceStage from '../components/journey/ExperienceStage'
import CredentialsStage from '../components/journey/CredentialsStage'
import LinearLayerStage from '../components/journey/LinearLayerStage'
import { useReveal } from '../hooks/useReveal'
import Footer from '../components/Footer'
import JourneyEntrance from '../components/JourneyEntrance'
import { education, profile } from '../data/portfolio'
import '../styles/index.css'
import './graph.css'

function OpeningPage({ onExplore }) {
  return <div className="chapter-opening"><JourneyEntrance onExplore={onExplore} /><HeroLossLandscape /></div>
}

function MedalPage() {
  return <section className="honors-view"><Medal size={40}/><NodePreview id="medal" /></section>
}

const stops = {
  intro: { title: 'My journey', note: profile.role, x: -260, y: -530, icon: ChartNoAxesCombined, view: OpeningPage },
  details: { title: 'Profile', note: 'Backend engineering, data systems, and applied AI.', x: 0, y: 0, icon: UserRound, view: AboutStage },
  schooling: { title: 'Education', note: education.university, view: EducationStage, x: 350, y: 580, icon: BookOpen },
  medal: { title: 'Silver Medal', note: education.award, x: 720, y: 845, icon: Medal, view: MedalPage },
  fork: { title: 'Alongside my degree', note: 'Coursework and independent projects during college.', x: 150, y: 1160, icon: GitFork },
  certs: { title: 'Certifications', note: 'Credentials and coursework', x: -435, y: 1740, icon: BadgeCheck, view: CredentialsStage },
  skills: { title: 'Skills & projects', note: 'Deep learning, backend systems, and the software I build', x: 735, y: 1740, icon: Network, view: LinearLayerStage },
  contact: { title: 'Reach me', note: '', x: 330, y: 2900, icon: Mail, view: Footer },
  work: { title: 'Professional experience', note: '', x: 120, y: 2320, icon: BriefcaseBusiness, view: ExperienceStage },
}
const branches = ['certs', 'skills']
const trunk = ['intro', 'details', 'schooling']
const edges = [
  ['intro', 'details'], ['details', 'schooling'], ['schooling', 'fork'], ['schooling', 'medal'],
  ...branches.flatMap(id => [['fork', id], [id, 'work']]), ['work', 'contact'],
]

function road(a, b) {
  const middle = (a.y + b.y) / 2
  return `M${a.x},${a.y} C${a.x},${middle} ${b.x},${middle} ${b.x},${b.y}`
}

// Evaluate the same cubic used to draw the road so the signal stays on its centerline.
function position(a, b, t) {
  const u = 1 - t
  return {
    x: a.x + (b.x - a.x) * t * t * (3 - 2 * t),
    y: a.y + (b.y - a.y) * (1.5 * u * u * t + 1.5 * u * t * t + t * t * t),
  }
}

function RouteOverview({ visit, active, places, edges }) {
  const lanes = branches
  const point = id => ({ x: id === 'medal' ? 540 : lanes.includes(id) ? 145 + lanes.indexOf(id) * 350 : 320, y: id === 'medal' ? 130 : 65 + places[id].y / 580 * 54 })
  return <svg className="atlas-overview" viewBox="0 0 640 405" aria-label="Full journey with two college paths">
    {edges.map(([from, to]) => <path key={from + to} d={road(point(from), point(to))} />)}
    {Object.entries(places).map(([id, p]) => {
      const { x, y } = point(id)
      if (id === 'medal') return <g key={id} className="overview-medal" transform={`translate(${x} ${y})`} tabIndex="0" role="button" aria-label={education.award} onClick={() => visit(id)}
        onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); visit(id) } }}>
        <circle r="14" /><Medal x="-9" y="-9" width="18" height="18" /><text y="30" textAnchor="middle">Silver Medal</text>
        <text className="medal-caption" y="52" textAnchor="middle">2nd rank · 9.61 CGPA</text>
      </g>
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

export default function PortfolioAtlas() {
  useReveal()
  const framing = useRef(null)
  const scene = useRef(null)
  const track = useRef(null)
  const dialog = useRef(null)
  const chapters = useRef({})
  const stopsAt = useRef({})
  const pendingVisit = useRef(null)
  const enterFromHome = useRef(location.hash === '#journey')
  const [size, setSize] = useState({ w: window.innerWidth, h: window.innerHeight })
  const places = useMemo(() => ({
    ...stops,
    medal: { ...stops.medal, x: stops.schooling.x + Math.min(370, size.w * .38) },
  }), [size.w])
  const world = useRef(null)
  const signal = useRef(null)
  const [step, setStep] = useState(0)
  const [branch, setBranch] = useState('skills')
  const [panel, setPanel] = useState(null)
  const [includeMedal, setIncludeMedal] = useState(false)
  const route = useMemo(() => [...trunk, ...(includeMedal ? ['medal'] : []), 'fork', branch, 'work', 'contact'], [branch, includeMedal])
  const visibleEdges = includeMedal ? [...edges, ['medal', 'fork']] : edges
  const forkIndex = route.indexOf('fork')
  const last = route.length - 1
  const active = route[Math.min(last, Math.round(step))]
  const atFork = Math.abs(step - forkIndex) < .32
  const scale = size.w < 650 ? .79 : 1.06
  const vw = size.w / scale
  const vh = size.h / scale
  const sectionHeight = Math.max(540, size.h * .9)

  useEffect(() => {
    const resize = () => setSize({ w: window.innerWidth, h: window.innerHeight })
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  function seek(id, point = 'read') {
    const target = stopsAt.current[id]
    if (!target) return
    window.scrollTo({ top: target[point], behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }

  useLayoutEffect(() => {
    const height = size.h
    const transition = Math.max(230, height * .45)
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let paintedPage = null
    let frames = []
    let frame
    function measure() {
      let start = track.current.offsetTop
      frames = route.map((id, index) => {
        const el = chapters.current[id]
        const page = el.querySelector('.chapter-page')
        const content = el.querySelector('.chapter-content')
        const entry = index && page ? transition : 0
        const reading = page ? Math.max(0, content.offsetHeight - height) : 0
        const hold = id === 'fork' ? height * .42 : height * .16
        const read = start + entry
        const leave = read + hold + reading
        const end = leave + (page && index !== last ? transition : 0)
        const next = end + (index === last ? 0 : sectionHeight)
        el.style.height = (next - start + (index === last ? height : 0)) + 'px'
        const data = {id, el, page, content, start, read, leave, end, next, reading, hold}
        stopsAt.current[id] = data
        start = next
        return data
      })
      readScroll()
    }
    function readScroll() {
      frame = undefined
      const y = window.scrollY
      const index = Math.max(0, frames.findLastIndex(item => y >= item.start - .5))
      const current = frames[index]
      if (!current) return
      const {start, read, leave, end, next, reading, hold} = current
      const clamp = n => Math.max(0, Math.min(1, n))
      let reveal = current.page ? 1 : 0
      if (y < read) reveal = clamp((y - start) / Math.max(1, read - start))
      if (y > leave && index !== last) reveal = clamp((end - y) / Math.max(1, end - leave))
      const page = reveal > .001 ? current.page : null
      if (page !== paintedPage) {
        if (paintedPage) {
          delete paintedPage.dataset.paint
          paintedPage.inert = true
        }
        if (page) page.dataset.paint = 'true'
        paintedPage = page
      }
      // Grow the surface first. Bring the readable page in only once it fills the viewport.
      const surface = clamp(reveal / .72)
      const ink = clamp((reveal - .72) / .28)
      if (page) {
        const radius = 65 + (Math.hypot(size.w, height) / 2 - 65) * surface
        page.style.setProperty('--surface-zoom', radius / 65)
        page.style.setProperty('--surface-opacity', reduced.matches ? reveal : Math.min(1, reveal * 6))
        page.style.setProperty('--content-opacity', ink)
        page.inert = ink < .98
        const offset = Math.min(reading, Math.max(0, y - read - hold))
        current.content.style.transform = `translate3d(0,${-offset}px,0)`
      }
      const graphOpacity = 1 - clamp((surface - .3) / .65)
      scene.current.style.opacity = graphOpacity
      scene.current.inert = graphOpacity < .5
      scene.current.style.visibility = graphOpacity === 0 ? 'hidden' : 'visible'
      const value = Math.min(last, index + clamp((y - end) / Math.max(1, next - end)))
      const travel = route
      const i = Math.min(Math.floor(value), last - 1)
      const point = position(places[travel[i]], places[travel[i + 1]], value - i)
      // Let the signal lead the camera between stops, then meet it at the node center.
      const t = value - i
      const camera = position(places[travel[i]], places[travel[i + 1]], t - .105 * Math.sin(Math.PI * t))
      const distance = Math.min(1, Math.abs(value - forkIndex))
      const framingWeight = 1 - distance * distance * (3 - 2 * distance)
      const forkZoom = Math.min(.83, vw / 1510, vh / 1050)
      const zoom = 1 + (forkZoom - 1) * framingWeight
      framing.current.setAttribute('transform', `translate(0 ${-260 * forkZoom * framingWeight}) scale(${zoom})`)
      world.current.style.transform = `translate3d(${-camera.x}px, ${-camera.y}px, 0)`
      signal.current.setAttribute('transform', `translate(${point.x - camera.x} ${point.y - camera.y})`)
      const docking = Math.min(1, Math.min(t, 1 - t) / .065)
      signal.current.style.opacity = docking
      signal.current.dataset.docked = Math.abs(value - Math.round(value)) < .012

      // React owns stop changes; camera motion bypasses reconciliation.
      setStep(Math.round(value * 4) / 4)
    }
    const scroll = () => { if (frame === undefined) frame = requestAnimationFrame(readScroll) }
    const observer = new ResizeObserver(measure)
    route.forEach(id => {
      const content = chapters.current[id].querySelector('.chapter-content')
      if (content) observer.observe(content)
    })
    measure()
    if (pendingVisit.current) {
      seek(pendingVisit.current)
      pendingVisit.current = null
    } else if (enterFromHome.current) {
      enterFromHome.current = false
      seek('intro', 'end')
    }
    window.addEventListener('scroll', scroll, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', scroll)
      cancelAnimationFrame(frame)
      if (paintedPage) delete paintedPage.dataset.paint
    }
  }, [sectionHeight, last, route, size.h, size.w, vw, vh, places, forkIndex])

  function open(id) {
    setPanel(id)
    dialog.current.showModal()
  }
  function visit(id) {
    if (dialog.current.open) dialog.current.close()
    if (id === 'medal' && !includeMedal) { pendingVisit.current = id; setIncludeMedal(true); return }
    if (branches.includes(id) && id !== branch) {
      pendingVisit.current = id
      setBranch(id)
    } else seek(id)
  }
  const node = places[active]
  return <main id="top" className="atlas chapter-journey" ref={track}>
    <div className="atlas-screen" data-fork={atFork} data-origin={active === 'details'} data-copy-side={node.x > 100 ? 'right' : 'left'} style={{ height: size.h, marginBottom: -size.h }}>
      <div ref={scene} className="journey-scene">
      <div className="journey-ambient" aria-hidden="true"><i /><i /></div>
      <svg className="atlas-map" aria-label="Portfolio journey graph" viewBox={`${-vw / 2} ${-vh / 2} ${vw} ${vh}`}>
        <defs><radialGradient id="node-face" cx=".3" cy=".2" r=".9">
          <stop stopColor="#41404e" /><stop offset=".55" stopColor="#262632" /><stop offset="1" stopColor="#17171e" />
        </radialGradient></defs>
        <g ref={framing}><g ref={world} className="journey-world">
        {visibleEdges.map(([from, to]) => {
          const a = places[from], b = places[to]
          const chosen = route[route.indexOf(from) + 1] === to && route.includes(from)
          const d = road(a, b)
          return <g key={from + to} className={chosen ? 'atlas-road selected' : 'atlas-road'}>
            {atFork && from === 'fork' && <path d={d} className="route-hit" aria-label={'Choose ' + places[to].title} onClick={() => setBranch(to)} />}
            <path d={d} className="road-bed" />
            <path d={d} className="road-line" />
            {chosen && from === 'fork' && <path key={to} d={d} pathLength="1" className="branch-trace" />}
            {[.28, .62, .82].map(t => {
              const pt = position(a, b, t)
              const next = position(a, b, t + .001)
              const angle = Math.atan2(next.y - pt.y, next.x - pt.x) * 180 / Math.PI
              return <path key={t} d="M-8 -6 0 0 -8 6" transform={`translate(${pt.x} ${pt.y}) rotate(${angle})`} fill="none" pointerEvents="none" stroke={chosen ? '#ffc599' : '#898a99'} strokeWidth="3" />
            })}
          </g>
        })}
        {Object.entries(places).map(([id, p]) => {
          const Icon = p.icon
          const factor = { work: 1.52, skills: 1.47, certs: 1.39, details: 1.33, medal: 1.08 }[id] ?? 1.2
          const accent = { work: '#a9d7c4', skills: '#d8b8f3', certs: '#f1c28c', medal: '#e0e6ef' }[id] ?? '#ffc599'
          const selecting = atFork && branches.includes(id)
          const inspect = () => selecting ? setBranch(id) : visit(id)
          return <g key={id} transform={`translate(${p.x} ${p.y})`} className="atlas-node" data-kind={id} style={{ color: accent }}
            data-current={id === active} role="button" aria-pressed={selecting ? id === branch : undefined} tabIndex={id === active || selecting || (id === 'medal' && active === 'schooling') ? 0 : -1} aria-label={p.title}
            onClick={inspect}
            onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); inspect() } }}>
            <g transform={`scale(${factor * 1.15})`}>
            {id === 'fork'
              ? <path d="M0 -61 53 -30 53 30 0 61 -53 30 -53 -30Z" fill="url(#node-face)" stroke="currentColor" strokeWidth="2" />
              : <circle r={id === 'medal' ? 49 : 60} fill="url(#node-face)" stroke="currentColor" strokeWidth="2" />}
            <Icon x="-23" y="-23" width="46" height="46" stroke="currentColor" strokeWidth="1.65" />
            </g>
            {id !== 'details' && <text className={selecting ? 'branch-label' : undefined} y={selecting ? 133 : -80 * factor} textAnchor="middle">{p.title}</text>}
          </g>
        })}
        </g>
        <g ref={signal} pointerEvents="none">
          <circle r="11" className="atlas-halo" /><circle r="5" fill="#efffdc" />
        </g>
        </g>
      </svg>
      <header className="atlas-header"><a href="/" aria-label="Return to portfolio home"><Route size={20} />{profile.name}</a><button onClick={() => open('overview')}><Layers size={16} /> Full graph</button></header>
      {active !== 'details' && active !== 'fork' && <aside className="atlas-card">
        <div className="atlas-location"><span />Journey / {String(Math.round(step) + 1).padStart(2, '0')}</div>
        <h1 key={active}>{node.title}</h1>
        {node.note && <p>{node.note}</p>}
      </aside>}
      {atFork && <div className="journey-controls"><p className="branch-instruction">Select a path, or scroll for {places[branch].title}.</p></div>}
      </div>
    </div>
    {route.map(id => {
      const View = places[id].view
      return <section className="chapter-track" key={id} ref={el => { chapters.current[id] = el }} aria-label={places[id].title}>
        {View && <div className="chapter-page" style={{height: size.h}}>
          <div className={'chapter-content chapter-' + id}>
            {id === 'intro' ? <OpeningPage onExplore={() => seek('intro', 'end')} /> : <View />}
            {id !== 'intro' && id !== 'contact' && <button className="chapter-continue" onClick={() => seek(id, 'end')}>Back to path <ArrowDown size={16}/></button>}
          </div>
        </div>}
      </section>
    })}
    <dialog className="atlas-dialog" data-panel={panel} ref={dialog} onClose={() => setPanel(null)} aria-label={panel === 'overview' ? 'Full graph' : places[panel]?.title}>
      <header><strong>{panel === 'overview' ? 'Full graph' : places[panel]?.title}</strong><button onClick={() => dialog.current.close()}><ArrowLeft size={16} /> Back to journey</button></header>
      {panel === 'overview' ? <RouteOverview edges={visibleEdges} places={places} visit={visit} active={active} />
        : null}
    </dialog>
  </main>
}

