import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, ChevronRight, X } from 'lucide-react'
import { detailGroups } from './detailGroups'

// A path identifies repeated labels such as “Technology stack” under different projects.
const separator = ' › '

export default function DetailNodes({ station, width, height, origin, columnWidth, expanded, setExpanded, selected, setSelected, stationPreview, clearHighlight, inspector, reveal }) {
  const trigger = useRef(null)
  const dismiss = useRef(null)
  const keepPreview = () => clearTimeout(dismiss.current)
  function leavePreview() { dismiss.current = setTimeout(() => { setSelected(null); clearHighlight() }, 240) }
  useEffect(() => () => clearTimeout(dismiss.current), [])
  const nodes = detailGroups[station] ?? []
  const path = (selected ?? expanded ?? '').split(separator)
  const positioned = []
  const edges = []
  const cardWidth = Math.min(190, columnWidth * .85)
  let column = nodes, parentX = origin, parentY = height / 2
  let preview = stationPreview

  let side = 1
  for (let depth = 0; column?.length; depth++) {
    const gap = Math.max(60, Math.min(92, (height - 300) / Math.max(1,column.length-1)))
    const half = (column.length - 1) * gap / 2
    const middle = Math.max(170 + half, Math.min(height - 100 - half, parentY))
    let next
    const fromX = parentX, fromY = parentY
    column.forEach((node, i) => {
      const direction = depth ? side : node.side ?? 1
      const x = fromX + direction * columnWidth
      const siblings = depth ? column : column.filter(item=>(item.side ?? 1)===direction)
      const row = siblings.indexOf(node)
      const y = depth ? middle+i*gap-half : height/2+(row-(siblings.length-1)/2)*gap
      const key = [...path.slice(0,depth), node.label].join(separator)
      const active = path[depth] === node.label
      const category = node.category ?? (node.children ? 'group' : 'detail')
      positioned.push({node,x,y,key,active,category,direction})
      const start = fromX + direction * (depth ? cardWidth / 2 : Math.min(72, columnWidth * .36))
      const end = x - direction * cardWidth / 2
      const mid = (start + end)/2
      edges.push({key,active,category,d:`M${start} ${fromY} C${mid} ${fromY} ${mid} ${y} ${end} ${y}`})
      if (active) {
        side = direction
        next = node.children
        parentX = x
        parentY = y
        if (selected === key) preview = node
      }
    })
    column = next
  }

  function close() {
    trigger.current?.focus({preventScroll:true})
    setSelected(null)
    setExpanded(null)
    clearHighlight()
  }

  function inspect(event, key, node, follow, direction) {
    keepPreview()
    trigger.current = event.currentTarget
    clearHighlight()
    setSelected(key)
    setExpanded(key)
    if (follow && node.children) reveal(event.currentTarget.parentElement.offsetLeft + direction * columnWidth, cardWidth / 2)
  }

  const PreviewIcon = preview?.Icon
  return <div className="detail-constellation" data-station={station} onKeyDown={e=>{if(e.key==='Escape')close()}}>
    <svg aria-hidden="true" className="knowledge-links" width={width} height={height}>
      {edges.map(({key,active,d,category,title})=><path key={key} d={d} data-relation={category} data-active={active}>{title && <title>{title}</title>}</path>)}
    </svg>
    {positioned.map(({node,x,y,key,active,category,direction})=>{
      const Icon = node.Icon
      return <div key={key} className="knowledge-anchor" style={{left:x,top:y,width:cardWidth}}>
        <button className="knowledge-node" data-kind={category} data-active={active} aria-expanded={node.children ? active : undefined}
          onPointerLeave={leavePreview} onPointerEnter={e=>{if(e.pointerType==='mouse')inspect(e,key,node,false,direction)}} onFocus={e=>inspect(e,key,node,false,direction)}
          onClick={e=>inspect(e,key,node,true,direction)}>
          <span className="knowledge-icon">{node.logo ? <img src={node.logo} alt=""/> : <Icon size={23}/>}</span>
          <span className="node-copy"><small>{({group:'Explore',company:'Company',project:'Project',role:'Role',award:'Achievement',detail:'Detail',technology:'Technology'})[category]}</small><span>{node.label}</span></span>{node.children && <ChevronRight size={14}/>}
        </button>
      </div>
    })}
    {preview && inspector.current && createPortal(<aside data-station={station} className="inspector-card" onPointerEnter={keepPreview} onPointerLeave={leavePreview} id="node-preview" aria-live="polite" onKeyDown={e=>{if(e.key==='Escape')close()}}>
      <header><small>{preview.kind}</small><button onClick={close} aria-label="Close preview"><X size={15}/></button></header>
      <div className="inspector-identity">{preview.logo ? <img className="inspector-logo" src={preview.logo} alt=""/> : PreviewIcon && <PreviewIcon size={26}/>}</div>
      <h2>{preview.title ?? preview.label}</h2><p>{preview.text}</p>
      {preview.links && <dl className="project-relations">{Object.entries(preview.links).map(([group,technologies]) =>
        <div key={group}><dt>{group}</dt><dd>{technologies.join(' · ')}</dd></div>)}</dl>}
      {preview.detail && <div className="inspector-meta">{preview.detail}</div>}
      {preview.url && <a href={preview.url} target="_blank" rel="noreferrer">{preview.action ?? 'Visit '+(preview.linkLabel ?? preview.label)}<ArrowUpRight size={15}/></a>}
    </aside>,inspector.current)}
  </div>
}
