import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowUpRight, Award, BookOpen, BriefcaseBusiness, CircuitBoard, GraduationCap, Layers, Mail, Route, UserRound, Users, X } from 'lucide-react'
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
  amrita: { title: 'Academic honors', note: 'Silver Medal · Second in program', x: -90, y: 1160, icon: GraduationCap },
  fork: { title: 'Choose a path', note: 'Three routes to professional experience', x: 150, y: 1740, icon: Route },
  certs: { title: 'Certifications', note: 'Credentials and coursework', x: -280, y: 2320, icon: Award, view: CredentialsStage },
  club: { title: 'Club activity', note: 'Mentoring through ACM', x: 150, y: 2320, icon: Users },
  skills: { title: 'Skills & projects', note: 'Deep learning, backend systems, and the software I build', x: 580, y: 2320, icon: CircuitBoard, view: LinearLayerStage },
  work: { title: 'Professional experience', note: 'Metro Global Solutions · Doctreen', x: 120, y: 2900, icon: BriefcaseBusiness, view: ExperienceStage },
  contact: { title: 'Build something', note: 'Get in touch with Hari', x: -230, y: 3480, icon: Mail, view: Footer },
}
const actions = {
  details: 'Meet Hari', schooling: 'View education', amrita: 'View academic honors',
  certs: 'View credentials', club: 'Explore mentoring', skills: 'Explore skills & projects',
  work: 'View experience', contact: 'Get in touch',
}
const branches = ['certs', 'club', 'skills']
const trunk = ['details', 'schooling', 'amrita', 'fork']
const edges = [
  ['details', 'schooling'], ['schooling', 'amrita'], ['amrita', 'fork'],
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
  const point = id => ({ x: branches.includes(id) ? 90 + branches.indexOf(id) * 180 : 270, y: 30 + places[id].y / 580 * 64 })
  return <svg className="atlas-overview" viewBox="0 0 540 450" aria-label="Full route with three branches">
    {edges.map(([from, to]) => <path key={from + to} d={road(point(from), point(to))} />)}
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
  const atFork = Math.abs(step - 3) < .32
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
      meter.current.style.transform = `scaleX(${value / 6})`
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
    if (destination > 3 && branch !== selected) {
      pendingJump.current = destination
      setBranch(selected)
    } else goTo(destination)
  }
  function choose(id) {
    setPreview(null)
    if (id === branch) goTo(4)
    else {
      // Keep the camera at the junction when the new road becomes scrollable.
      setBranch(id)
    }
  }
  const View = places[panel]?.view
  const node = places[active]
  return <main className="atlas" ref={track} style={{ height: size.h + last * sectionHeight }}>
    <div className="atlas-screen" data-copy-side={node.x > 100 ? 'right' : 'left'} style={{ height: size.h }}>
      <div className="journey-ambient" aria-hidden="true"><i /><i /></div>
      <svg className="atlas-map" aria-label="Portfolio journey graph" viewBox={`${-vw / 2} ${-vh / 2} ${vw} ${vh}`}>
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
          return <g key={id} transform={`translate(${p.x} ${p.y})`} className="atlas-node"
            onPointerEnter={e => { if (e.pointerType !== 'touch') showPreview(id) }}
            onPointerLeave={leavePreview} onFocus={() => showPreview(id)} onBlur={leavePreview}
            data-current={id === active} data-previewing={preview === id} role="button" tabIndex={id === active ? 0 : -1} aria-label={p.title}
            onClick={() => open(id)}
            onKeyDown={e => { if (e.key === 'Escape') setPreview(null); if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(id) } }}>
            <circle r="65" fill="transparent" />
            <g className="node-orbits" fill="none" stroke={id === 'skills' ? '#ae91bf' : id === 'work' ? '#9eb3ab' : '#bd8868'} strokeWidth=".9">
              <ellipse rx="92" ry="34" transform={`rotate(${id === 'contact' ? 24 : -27})`} />
              {branches.includes(id) && <ellipse rx="75" ry="32" transform="rotate(38)" />}
              {id === 'work' && <circle r="77" strokeDasharray="1 9" strokeWidth="4" />}
              {id === 'amrita' && <path d="M-76 0 0 -73 76 0 0 73Z" />}
            </g>
            <circle r="60" fill="none" stroke="#af9785" strokeDasharray="1 6" />
            <circle r="46" fill="#36261f" stroke="#c27849" /><circle r="37" fill="#1a1619" />
            <circle cx="79" cy="-28" r="5" fill="#e37038" />
            <Icon x="-13" y="-13" width="26" height="26" stroke="#ffc49d" />
            <text y="-80" textAnchor="middle">{p.title}</text>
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
          <button onClick={() => open('amrita')}><Award size={13} /> Silver Medal · 9.61 CGPA</button>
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
        {preview !== 'fork' && <button className="preview-open" onClick={() => open(preview)}>{actions[preview]} <ArrowUpRight size={13} /></button>}
      </section>}
    </div>
    <dialog className="atlas-dialog" data-panel={panel} ref={dialog} onClose={() => { setPanel(null); setPreview(null) }} aria-label={panel === 'overview' ? 'Full graph' : places[panel]?.title}>
      <header><strong>{panel === 'overview' ? 'Full graph' : places[panel]?.title}</strong><button onClick={() => dialog.current.close()}><ArrowLeft size={16} /> Back to journey</button></header>
      {panel === 'overview' ? <RouteOverview visit={visit} active={active} />
        : panel === 'fork' ? <section className="path-page"><h1>Choose a path</h1><div className="path-options">{branches.map(id => <button key={id} onClick={() => visit(id)}><strong>{places[id].title}</strong><span>{places[id].note}</span><ArrowUpRight size={18} /></button>)}</div></section>
        : <div className="atlas-content">{View ? <>{panel === 'details' && <HeroLossLandscape />}<View /></> : panel === 'club' ? <MentorTerminal /> : panel === 'amrita' ? <article className="honors-view">
          <Award size={42} strokeWidth={1.3} /><p>{education.university}</p>
          <h2>Silver Medal for Academic Excellence</h2>
          <p>{education.degree} · {education.specialization}</p>
          <dl><div><dt>Program rank</dt><dd>2nd</dd></div><div><dt>CGPA</dt><dd>9.61</dd></div></dl>
          <small>{education.period.split(' · ')[0]}</small>
        </article> : null}</div>}
    </dialog>
  </main>
}

