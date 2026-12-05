import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowUpRight, BadgeCheck, BookOpen, BriefcaseBusiness, CircuitBoard, GitFork, Medal, Network, Layers, Mail, Route, UserRound, Users, X } from 'lucide-react'
import HeroLossLandscape from '../components/HeroLossLandscape'
import NodePreview from './NodePreview'
import AboutStage from '../components/journey/AboutStage'
import EducationStage from '../components/journey/EducationStage'
import ExperienceStage from '../components/journey/ExperienceStage'
import CredentialsStage, { MentorTerminal } from '../components/journey/CredentialsStage'
import LinearLayerStage from '../components/journey/LinearLayerStage'
import Footer from '../components/Footer'
import { education, profile, projects } from '../data/portfolio'
import '../styles/index.css'
import './graph.css'

const places = {
  details: { title: 'Details', note: profile.role, x: 0, y: 0, icon: UserRound, view: AboutStage },
  schooling: { title: 'Education', note: education.university, view: EducationStage, x: 350, y: 580, icon: BookOpen },
  medal: { title: 'Silver Medal', note: education.award, x: 305, y: 1305, icon: Medal },
  fork: { title: 'The interchange', note: 'Coursework, community, and engineering meet here.', x: 150, y: 1160, icon: GitFork },
  certs: { title: 'Certifications', note: 'Credentials and coursework', x: -280, y: 1740, icon: BadgeCheck, view: CredentialsStage },
  club: { title: 'Club activity', note: 'Mentoring through ACM', x: 150, y: 1740, icon: Users },
  skills: { title: 'Skills & projects', note: 'Deep learning, backend systems, and the software I build', x: 580, y: 1740, icon: Network, view: LinearLayerStage },
  work: { title: 'Professional experience', note: 'Metro Global Solutions · Doctreen', x: 120, y: 2320, icon: BriefcaseBusiness, view: ExperienceStage },
  contact: { title: 'Build something', note: 'Get in touch with Hari', x: -230, y: 2900, icon: Mail, view: Footer },
}
const actions = {
  details: 'Meet Hari', schooling: 'View education',
  certs: 'View credentials', club: 'Explore mentoring', skills: 'Explore skills & projects',
  work: 'View experience', contact: 'Get in touch',
}
const branches = ['certs', 'club', 'skills']
const trunk = ['details', 'schooling', 'fork']
const edges = [
  ['details', 'schooling'], ['schooling', 'fork'], ['fork', 'medal'],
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

function RouteOverview({ visit, active }) {
  const lanes = [...branches, 'medal']
  const point = id => ({ x: lanes.includes(id) ? 82 + lanes.indexOf(id) * 158 : 320, y: id === 'medal' ? 222 : 30 + places[id].y / 580 * 64 })
  return <svg className="atlas-overview" viewBox="0 0 640 405" aria-label="Full route with three branches">
    {edges.map(([from, to]) => <path key={from + to} d={road(point(from), point(to))} />)}
    {Object.entries(places).map(([id, p]) => {
      const { x, y } = point(id)
      if (id === 'medal') return <g key={id} className="overview-medal" transform={`translate(${x} ${y})`} tabIndex="0" aria-label={education.award}>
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
  const track = useRef(null)
  const dialog = useRef(null)
  const [size, setSize] = useState({ w: window.innerWidth, h: window.innerHeight })
  const world = useRef(null)
  const signal = useRef(null)
  const meter = useRef(null)
  const progress = useRef(0)
  const [step, setStep] = useState(0)
  const [preview, setPreview] = useState(null)
  const [branch, setBranch] = useState(null)
  const [panel, setPanel] = useState(null)
  const jumpToProjects = useRef(false)
  const dismissTimer = useRef(null)
  function retainPreview() { clearTimeout(dismissTimer.current) }
  function showPreview(id) { retainPreview(); setPreview(id) }
  function leavePreview() { retainPreview(); dismissTimer.current = setTimeout(() => setPreview(null), 550) }
  useEffect(() => () => clearTimeout(dismissTimer.current), [])
  const pendingJump = useRef(null)
  const route = branch ? [...trunk, branch, 'work', 'contact'] : trunk
  const last = route.length - 1
  const active = route[Math.min(last, Math.round(step))]
  const atFork = Math.abs(step - (trunk.length - 1)) < .32
  const scale = size.w < 650 ? .79 : 1.06
  const vw = size.w / scale
  const vh = size.h / scale
  const sectionHeight = Math.max(540, size.h * .9)

  useEffect(() => {
    const resize = () => setSize({ w: window.innerWidth, h: window.innerHeight })
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  useLayoutEffect(() => {
    let jumpFrame
    if (pendingJump.current !== null) {
      const top = track.current.offsetTop + pendingJump.current * sectionHeight
      jumpFrame = requestAnimationFrame(() => window.scrollTo({ top, behavior: 'instant' }))
      pendingJump.current = null
    }
    let frame
    const read = () => {
      frame = undefined
      const value = Math.max(0, Math.min(last, window.scrollY / sectionHeight))
      if (value !== progress.current) setPreview(null)
      progress.current = value
      const travel = branch ? [...trunk, branch, 'work', 'contact'] : trunk
      const i = Math.min(Math.floor(value), last - 1)
      const point = position(places[travel[i]], places[travel[i + 1]], value - i)
      world.current.style.transform = `translate3d(${-point.x}px, ${-point.y}px, 0)`
      signal.current.style.opacity = Math.min(1, Math.abs(value - Math.round(value)) * 14)
      meter.current.style.transform = `scaleX(${value / (trunk.length + 2)})`
      // React owns stop changes; camera motion bypasses reconciliation.
      setStep(Math.round(value * 4) / 4)
    }
    const scroll = () => { if (frame === undefined) frame = requestAnimationFrame(read) }
    read()
    window.addEventListener('scroll', scroll, { passive: true })
    return () => { window.removeEventListener('scroll', scroll); cancelAnimationFrame(frame); cancelAnimationFrame(jumpFrame) }
  }, [sectionHeight, last, branch])

  function goTo(n) {
    window.scrollTo({ top: track.current.offsetTop + n * sectionHeight, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }
  useLayoutEffect(() => {
    // Existing stages reveal their cards and connections through this attribute.
    dialog.current.querySelectorAll('[data-reveal]').forEach(element => {
      element.dataset.visible = 'true'
    })
    if (panel !== 'skills' || !jumpToProjects.current) return
    jumpToProjects.current = false
    const heading = dialog.current.querySelector('.linear-layer-output > header')
    if (heading) dialog.current.scrollTop += heading.getBoundingClientRect().top - dialog.current.getBoundingClientRect().top - dialog.current.querySelector('header').offsetHeight - 12
  }, [panel])

  function open(id, projectsFirst = false) {
    jumpToProjects.current = projectsFirst
    setPreview(null)
    setPanel(id)
    if (!dialog.current.open) dialog.current.showModal()
    dialog.current.scrollTop = 0
  }
  function visit(id) {
    dialog.current.close()
    const selected = branches.includes(id) ? id : branch ?? 'skills'
    const itinerary = [...trunk, selected, 'work', 'contact']
    const destination = itinerary.indexOf(id)
    if (destination >= trunk.length && branch !== selected) {
      pendingJump.current = destination
      setBranch(selected)
    } else goTo(destination)
  }
  function choose(id) {
    setPreview(null)
    if (id === branch) goTo(trunk.length)
    else {
      pendingJump.current = trunk.length
      setBranch(id)
    }
  }
  const View = places[panel]?.view
  const node = places[active]
  return <main className="atlas" ref={track} style={{ height: size.h + last * sectionHeight }}>
    <div className="atlas-screen" data-origin={active === 'details'} data-copy-side={node.x > 100 ? 'right' : 'left'} style={{ height: size.h }}>
      <div className="journey-ambient" aria-hidden="true"><i /><i /></div>
      <svg className="atlas-map" aria-label="Portfolio journey graph" viewBox={`${-vw / 2} ${-vh / 2} ${vw} ${vh}`}>
        <defs><radialGradient id="node-face" cx=".3" cy=".2" r=".9">
          <stop stopColor="#454049" /><stop offset=".55" stopColor="#28242b" /><stop offset="1" stopColor="#18171a" />
        </radialGradient></defs>
        <g ref={world} className="journey-world">
        {edges.map(([from, to]) => {
          const a = places[from], b = places[to]
          const chosen = route.includes(from) && route.includes(to)
          const d = road(a, b)
          return <g key={from + to} className={chosen ? 'atlas-road selected' : 'atlas-road'}>
            <path d={d} className="road-bed" />
            <path d={d} className="road-line" />
          </g>
        })}
        {Object.entries(places).map(([id, p]) => {
          if (branches.includes(id) && branch !== id) return null
          const Icon = p.icon
          const factor = { work: 1.52, skills: 1.47, certs: 1.39, details: 1.33, medal: 1.08 }[id] ?? 1.2
          const accent = { work: '#a9d7c4', skills: '#d8b8f3', certs: '#f1c28c', medal: '#e0e6ef' }[id] ?? '#ffc49d'
          const inspect = () => id === 'medal' ? showPreview(id) : open(id)
          return <g key={id} transform={`translate(${p.x} ${p.y})`} className="atlas-node" data-kind={id} style={{ color: accent }}
            onPointerEnter={e => { if (e.pointerType !== 'touch') showPreview(id) }}
            onPointerLeave={leavePreview} onFocus={() => showPreview(id)} onBlur={leavePreview}
            data-current={id === active} data-previewing={preview === id} role={id === 'medal' ? 'img' : 'button'} tabIndex={id === active || (id === 'medal' && atFork) ? 0 : -1} aria-label={p.title}
            onClick={inspect}
            onKeyDown={e => { if (e.key === 'Escape') setPreview(null); if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); inspect() } }}>
            <g transform={`scale(${factor})`}>
            <circle r="65" fill="transparent" />
            <g className="node-orbits" fill="none" stroke={id === 'skills' ? '#ae91bf' : id === 'work' ? '#9eb3ab' : '#bd8868'} strokeWidth=".9">
              <ellipse rx="92" ry="34" transform={`rotate(${id === 'contact' ? 24 : -27})`} />
              {branches.includes(id) && <ellipse rx="75" ry="32" transform="rotate(38)" />}
              {id === 'work' && <circle r="77" strokeDasharray="1 9" strokeWidth="4" />}
              {id === 'medal' && <path d="M-76 0 0 -73 76 0 0 73Z" />}
            </g>
            <circle r="60" fill="none" stroke="#af9785" strokeDasharray="1 6" />
            {id === 'fork' ? <path d="M0 -51 45 -25 45 25 0 51 -45 25 -45 -25Z" fill="url(#node-face)" stroke="currentColor" strokeWidth="2.2" /> :
              <><circle r="46" fill="url(#node-face)" stroke="currentColor" strokeWidth="1.5" /><circle r="39" fill="none" stroke="currentColor" strokeOpacity=".22" /></>}
            <circle cx="79" cy="-28" r="5" fill="#e37038" />
            <Icon x="-18" y="-18" width="36" height="36" stroke="currentColor" strokeWidth="1.5" />
            </g>
            <text y={-73 * factor} textAnchor="middle">{p.title}</text>
          </g>
        })}
        </g>
        <g ref={signal} pointerEvents="none">
          <circle r="10" className="atlas-halo" /><circle r="4" fill="#efffdc" />
        </g>
      </svg>
      <header className="atlas-header"><a href="#origin" onClick={e => { e.preventDefault(); goTo(0) }}><Route size={20} />{profile.name}</a><button onClick={() => open('overview')}><Layers size={16} /> Full graph</button></header>
      <aside className="atlas-card">
        <div className="atlas-location"><span />{step < .5 ? profile.location : 'Journey / ' + String(Math.round(step) + 1).padStart(2, '0')}</div>
        <h1 key={active}>{active === 'details' ? <>S Hari <em>Sankar</em></> : node.title}</h1>
        <p>{node.note}</p>
        {active === 'details' && <div className="journey-highlights">
          <button onClick={() => open('skills', true)}><CircuitBoard size={13} /> {projects.length} projects <ArrowUpRight size={12} /></button>
        </div>}
      </aside>
      <div className="journey-controls">
        {atFork ? <div className="atlas-choices">{branches.map(id => <button key={id} aria-pressed={branch === id} onPointerEnter={e => { if (e.pointerType !== 'touch') showPreview(id) }} onPointerLeave={leavePreview} onFocus={() => showPreview(id)} onBlur={leavePreview} onClick={() => choose(id)}>{places[id].title}</button>)}</div>
          : active !== 'fork' && <button className="atlas-open" onClick={() => open(active)}>{actions[active]} <ArrowUpRight size={16} /></button>}
        <div className="atlas-meter" aria-hidden="true"><i ref={meter} /></div>
        {step < last && <button className="atlas-next" onClick={() => goTo(Math.min(last, Math.floor(progress.current + .02) + 1))}><ArrowDown size={13} /> Scroll to travel</button>}
      </div>
      {preview && !panel && <section key={preview} className="journey-preview" aria-label={places[preview].title + ' preview'}
        onPointerEnter={retainPreview} onPointerLeave={leavePreview} onFocus={retainPreview}
        onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) leavePreview() }}
        onKeyDown={e => { if (e.key === 'Escape') setPreview(null) }}>
        <button className="preview-close" aria-label="Close preview" onClick={() => setPreview(null)}><X size={15} /></button>
        <NodePreview id={preview} />
        {preview !== 'fork' && preview !== 'medal' && <button className="preview-open" onClick={() => open(preview)}>{actions[preview]} <ArrowUpRight size={13} /></button>}
      </section>}
    </div>
    <dialog className="atlas-dialog" data-panel={panel} ref={dialog} onClose={() => { setPanel(null); setPreview(null) }} aria-label={panel === 'overview' ? 'Full graph' : places[panel]?.title}>
      <header><strong>{panel === 'overview' ? 'Full graph' : places[panel]?.title}</strong><button onClick={() => dialog.current.close()}><ArrowLeft size={16} /> Back to journey</button></header>
      {panel === 'overview' ? <RouteOverview visit={visit} active={active} />
        : panel === 'fork' ? <section className="path-page">
          <GitFork size={36} /><h1>The interchange</h1>
          <div className="path-options">{branches.map(id => <button key={id} onClick={() => visit(id)}><strong>{places[id].title}</strong><span>{places[id].note}</span><ArrowUpRight size={18} /></button>)}</div>
          <aside className="interchange-medal" tabIndex="0" aria-label={education.award}>
            <Medal size={26} /><strong>Silver Medal</strong>
            <span>Academic Excellence · 2nd in program · 9.61 CGPA</span>
          </aside>
        </section>
        : <div className="atlas-content">{View ? <>{panel === 'details' && <HeroLossLandscape />}<View /></> : panel === 'club' ? <MentorTerminal /> : null}</div>}
    </dialog>
  </main>
}

