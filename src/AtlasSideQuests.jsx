import {useEffect, useId, useLayoutEffect, useRef, useState} from 'react'
import {
  ArrowUpRight, Clapperboard, Film, Flag, Gamepad2, MoonStar,
  Pause, Play, Puzzle, Star, Youtube,
} from 'lucide-react'
import {interests, sections} from './data/atlasCopy'

function Knight({size}) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
    <path d="M6 19c0-4 6-5 6-10l-5 4-4-2 2-4 4-3V1l4 2c6 1 7 8 6 16Z"/>
    <path d="M5 19h15v3H5zM9 7h.2M15 6q3 4 2 9"/>
  </svg>
}

const icons = {
  youtube: Youtube, film: Clapperboard, gaming: Gamepad2, knight: Knight,
  puzzle: Puzzle, moon: MoonStar,
}

// Draw one sector facing up. Rotate its outline and keep its label upright.
const step = 360 / interests.length
function arc(radius, reverse = false) {
  const angle = (step / 2 - 1) * Math.PI / 180
  const x = radius * Math.sin(angle) * (reverse ? -1 : 1)
  const y = -radius * Math.cos(angle)
  return `${-x} ${y} A${radius} ${radius} 0 0 ${reverse ? 0 : 1} ${x} ${y}`
}
const sector = `M${arc(235)} L${arc(106, true)} Z`
const rim = `M${arc(242)}`

function QuestWheel({active, choose, readerId, reveal, moving, children}) {
  const previewTimer = useRef(null)
  const wheel = useRef(null)
  useLayoutEffect(() => {
    if (!moving) wheel.current.querySelector('[aria-pressed="true"]')?.focus({preventScroll: true})
  }, [moving])
  function cancelPreview() {
    clearTimeout(previewTimer.current)
  }
  useEffect(() => cancelPreview, [])

  return <div className="quest-wheel" data-icon={interests[active].icon} ref={wheel}>
    <div className="quest-hub">{children}<h2>{sections[9].title}</h2></div>
    <svg viewBox="-250 -250 500 500" role="group" aria-label={sections[9].label}>
      <circle r="99" className="quest-dial" aria-hidden="true"/>
      {interests.map(({label, icon}, index) => {
        const Icon = icons[icon] ?? Star
        const angle = index * step * Math.PI / 180
        const x = Math.sin(angle) * 170
        const y = -Math.cos(angle) * 170
        function activate() {
          cancelPreview()
          choose(index)
        }
        return <g key={label} className="quest-node" data-icon={icon}
          role="button" tabIndex={0} aria-label={label} aria-pressed={index === active}
          aria-controls={readerId} onFocus={activate}
          onClick={() => {
            activate()
            reveal()
          }}
          onPointerMove={event => {
            // Preview only when the mouse settles, so crossing the wheel doesn't change the reader.
            if (event.pointerType !== 'mouse' || index === active) return
            cancelPreview()
            previewTimer.current = setTimeout(activate, 180)
          }}
          onPointerLeave={cancelPreview}
          onKeyDown={event => {
            if (event.key !== 'Enter' && event.key !== ' ') return
            event.preventDefault()
            if (event.repeat) return
            activate()
            reveal(true)
          }}>
          <g transform={`rotate(${step * index})`}>
            <path className="quest-sector" d={sector}/>
            <path className="quest-rim" d={rim}/>
          </g>
          <g transform={`translate(${x} ${y})`} aria-hidden="true">
            <g className="quest-symbol"><Icon size={36}/></g>
          </g>
          <text x={x} y={y + 28} textAnchor="middle">{label}</text>
        </g>
      })}
    </svg>
  </div>
}

function ChannelGroup({group}) {
  return <div className="quest-group">
    <h4>{group.label}</h4>
    <ul>
      {group.items.map(({name, image, url}) => <li key={name}>
        <a href={url} target="_blank" rel="noopener noreferrer">
          <img src={'/side-quests/' + image} alt="" width="36" height="36"/>
          {name}<ArrowUpRight size={16} aria-hidden="true"/>
        </a>
      </li>)}
    </ul>
  </div>
}

function Favourite({feature}) {
  const {name, image, caption, detail, companion} = feature
  return <div className="quest-feature">
    <div className="quest-covers" style={{'--art': `url("/side-quests/${image}")`}}>
      {companion && <img src={'/side-quests/' + companion.image} alt={companion.name}/>}
      <img src={'/side-quests/' + image} alt=""/>
    </div>
    <div>
      <span><Star size={14} fill="currentColor" aria-hidden="true"/>{caption}</span>
      <h4>{name}</h4>
      {detail && <p>{detail}</p>}
    </div>
  </div>
}

function Posters({items, wide = false}) {
  const covers = items.filter(item => Boolean(item.wide) === wide)
  if (!covers.length) return null
  return <ul className={wide ? 'quest-stills' : 'quest-posters'} data-count={covers.length}>
    {covers.map(({name, image, caption, favourite}) => <li key={name}>
      {image ? <img src={'/side-quests/' + image} alt="" loading="lazy"/> : <Film aria-hidden="true"/>}
      <div>
        <b>{name}</b>
        {caption && <span>{favourite && <Star size={12} fill="currentColor" aria-hidden="true"/>}{caption}</span>}
      </div>
    </li>)}
  </ul>
}

function Reaction({reaction}) {
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    function stopIfReduced() {
      if (motion.matches) setPlaying(false)
    }
    motion.addEventListener('change', stopIfReduced)
    return () => motion.removeEventListener('change', stopIfReduced)
  }, [])
  const Control = playing ? Pause : Play
  return <div className="quest-reaction">
    <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? reaction.pause : reaction.play}>
      <img src={'/side-quests/' + (playing ? reaction.image : reaction.still)} alt={reaction.alt}/>
      <Control aria-hidden="true" size={16} fill="currentColor"/>
    </button>
    <div><b>{reaction.title}</b><p>{reaction.detail}</p></div>
  </div>
}

function Meme({meme}) {
  return <figure className="quest-meme">
    <img src={'/side-quests/' + meme.image} alt={meme.alt} loading="lazy"/>
    <figcaption>{meme.setup}<span lang="ml">{meme.line}</span></figcaption>
  </figure>
}

function Games({games, label, selected, select}) {
  const game = games[selected]
  const Mark = game.favourite ? Star : Flag
  return <div className="quest-games">
    <div className="game-covers" role="group" aria-label={label}>
      {games.map(({name, image, label, narrow}, index) => <button key={name} type="button"
        aria-label={name} aria-pressed={selected === index}
        onFocus={() => select(index)} onClick={() => select(index)}
        onPointerEnter={event => {if (event.pointerType === 'mouse') select(index)}}>
        <img src={'/side-quests/' + image} data-narrow={narrow} alt=""/>
        <span>{label}</span>
      </button>)}
    </div>
    <div aria-live="polite" aria-atomic="true">
      <div className="game-note" key={game.name}>
        <span><Mark size={15} fill={game.favourite ? 'currentColor' : 'none'} aria-hidden="true"/>{game.caption}</span>
        <h4>{game.name}</h4>
        <p>{game.detail}</p>
      </div>
    </div>
  </div>
}

function Selector({options, title, selected, select, showCounts = false}) {
  return <div className={showCounts ? 'quest-collections' : 'quest-filters'} role="group" aria-label={title}>
    {options.map(({label, items}, index) => <button key={label} type="button"
      aria-pressed={index === selected} onClick={() => select(index)}>
      {label}{showCounts && items.length > 0 && <span>{items.length}</span>}
    </button>)}
  </div>
}

function Library({entry, collection, selectCollection}) {
  const {label, feature, collections, reaction} = entry
  const group = collections?.[collection] ?? entry
  const {items: posters, placeholder} = group
  return <div className="quest-library">
    {feature && <Favourite feature={feature}/>}
    {collections && <Selector options={collections} title={label} showCounts
      selected={collection} select={selectCollection}/>}
    <div aria-live="polite">
      {posters.length ? <>
        <Posters key={collection} items={posters}/>
        <Posters items={posters} wide/>
      </> : <p>{placeholder}</p>}
    </div>
    {reaction && <Reaction reaction={reaction}/>}
  </div>
}

export default function SideQuests({children, moving}) {
  const [active, select] = useState(0)
  const [game, selectGame] = useState(0)
  const [shelf, selectShelf] = useState(0)
  const [collections, setCollections] = useState({})
  const reader = useRef(null)
  const readerId = useId()
  const current = interests[active]
  const summary = current.library?.[shelf].summary ?? current.detail
  const CurrentIcon = icons[current.icon] ?? Star
  // Animate the contents in place so the live heading and focused reader survive.
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const motion = reader.current.firstElementChild.animate(
      [{opacity: 0, transform: 'translateX(-10px)'}, {opacity: 1, transform: 'none'}],
      {duration: 260, easing: 'ease-out'},
    )
    return () => motion.cancel()
  }, [active])
  function choose(index) {
    if (index === active) return
    reader.current.scrollTop = 0
    select(index)
  }
  function reveal(focus = false) {
    const panel = reader.current
    if (focus) panel.focus({preventScroll: true})
    // On short phones, leave part of the wheel visible above the new details.
    const container = panel.parentElement
    if (container.scrollHeight > container.clientHeight) {
      const visible = Math.min(210, container.clientHeight * .65)
      const target = panel.offsetTop + visible - container.clientHeight
      if (target > container.scrollTop) container.scrollTop = target
    }
  }

  return <div className="side-quests">
    <QuestWheel active={active} choose={choose} readerId={readerId} reveal={reveal} moving={moving}>{children}</QuestWheel>
    <div className="quest-reader" ref={reader} id={readerId} role="region" tabIndex={0}
      aria-label={current.label} data-icon={current.icon}>
      <div className="quest-story">
        {!current.groups && !current.library && !current.games && !current.url &&
          <span className="quest-emblem"><CurrentIcon size={46} aria-hidden="true"/></span>}
        <div aria-live="polite" aria-atomic="true">
          <h3>{current.title}</h3>
          {summary && <p>{summary}</p>}
        </div>
        {current.library && <Selector options={current.library} title={current.title}
          selected={shelf} select={selectShelf}/>}
        {current.library && <Library key={shelf} entry={current.library[shelf]}
          collection={collections[shelf] ?? 0} selectCollection={index => setCollections({...collections, [shelf]: index})}/>}
        {current.meme && <Meme meme={current.meme}/>}
        {current.groups && <div className="quest-channels">
          {current.groups.map(group => <ChannelGroup key={group.label} group={group}/>)}
        </div>}
        {current.url && <a className="quest-profile" href={current.url} target="_blank" rel="noopener noreferrer">
          <span className="quest-piece"><Knight size={34}/></span>
          <span><b>@{current.url.split('/').at(-1)}</b>{current.linkLabel}</span>
          <ArrowUpRight size={20} aria-hidden="true"/>
        </a>}
        {current.games && <Games games={current.games} label={current.label} selected={game} select={selectGame}/>}
      </div>
    </div>
  </div>
}
