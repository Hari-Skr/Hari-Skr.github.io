import ui from './content/atlas/AtlasSkills.json'
import {useId, useState} from 'react'
import {
  ArrowUpRight, BrainCircuit, BriefcaseBusiness, Code2, Cpu, Database,
  UsersRound, Layers, Network, Boxes, SlidersHorizontal, Cloud, Settings2, ServerCog,
} from 'lucide-react'
import {cloudTools, modelServing, skillGroups} from './data/portfolio'
import {sections} from './data/atlasCopy'

const groups = [
  [
    [ui.core, Cpu, ui.coreDetail],
    [ui.design, Network, ui.designDetail],
    [ui.ai, BrainCircuit, ui.aiDetail],
    [ui.operations, Settings2, ui.operationsDetail],
  ],
  [
    [ui.languages, Code2, ui.languagesDetail],
    [ui.frameworks, Boxes, ui.frameworksDetail],
    [ui.data, Database, skillGroups[1].skills.join(' · ')],
    [ui.ml, SlidersHorizontal, skillGroups[2].skills.slice(0,4).join(' · ')],
    [modelServing.label, ServerCog, modelServing.skills.join(' · ')],
    [cloudTools.label, Cloud, cloudTools.skills.join(' · ')],
  ],
  [[ui.collaboration, UsersRound, ui.collaborationDetail]],
  [
    [ui.projects, Layers, ui.projectsDetail, 4],
    [ui.experience, BriefcaseBusiness, ui.experienceDetail, 3],
  ],
]

const columns = [ui.foundations,ui.tools,ui.teamwork,ui.practice]
export const skillsWidth = 820
export const minSkillsHeight = 740
const wide = [
  [[142,131],[142,211],[142,291],[142,371]],
  [[356,116],[356,170],[356,224],[356,278],[356,332],[356,386]],
  [[562,251]],
  [[736,194],[736,308]],
]
function compactPositions(height){
  // Spread extra height between layers while keeping the tap targets stable.
  const gap=(height-minSkillsHeight)/5
  const foundations=130+gap*.5
  const firstRow=252+gap*2
  const secondRow=340+gap*2.5
  const practice=552+gap*4.5
  return [
    [80,240,400,560].map(x=>[x,foundations]),
    [firstRow,secondRow].flatMap(y=>[106,320,534].map(x=>[x,y])),
    [[320,448+gap*3.5]],
    [[167,practice],[473,practice]],
  ]
}
// End curves at the node boundaries so the signal is visible for the full trip.
const radii = {horizontal:[23,101,38,83],vertical:[38,33,34,34]}
const toolHalfWidth=91
function horizontalPath([x,y],[u,v],k,i,j){
  const half=radii.horizontal
  if(k===0){
    // Spread the six outgoing paths along the circle and the four inputs
    // along the tool's left edge so adjoining signals stay distinct.
    const angle=(j-(wide[1].length-1)/2)*.36
    x+=half[0]*Math.cos(angle)
    y+=half[0]*Math.sin(angle)
    u-=half[1]
    v+=(i-(wide[0].length-1)/2)*7
    return `M${x} ${y} C${x+20} ${y} ${u-20} ${v} ${u} ${v}`
  }
  x+=half[k]
  u-=half[k+1]
  const mx=(x+u)/2
  return `M${x} ${y} C${mx} ${y} ${mx} ${v} ${u} ${v}`
}

function verticalPath([x,y],[u,v],k,i,j,positions){
  const half=radii.vertical
  // Separate the six inputs and outputs at the shared node boundaries.
  if(k===0)x+=(j-2.5)*15
  if(k===1)u+=(i%3-1)*58+(i<3?14:-14)
  // The lower row receives signals on the left. The upper row exits on the right.
  if(k===0&&j>=3){
    y+=half[0]
    const lane=u-103+i*2.5
    const entry=positions[1][0][1]-half[1]
    const bend=(y+entry)/2
    v+=(1.5-i)*8
    return `M${x} ${y} C${x} ${bend} ${lane} ${bend} ${lane} ${entry} V${v-8} Q${lane} ${v} ${u-toolHalfWidth} ${v}`
  }
  if(k===1&&i<3){
    const lane=x+102
    const exit=positions[1][3][1]+half[1]
    v-=half[2]
    const bend=(exit+v)/2
    return `M${x+toolHalfWidth} ${y} Q${lane} ${y} ${lane} ${y+10} V${exit} C${lane} ${bend} ${u} ${bend} ${u} ${v}`
  }
  y+=half[k]
  v-=half[k+1]
  if(k===0)u+=(i-1.5)*26
  const my=(y+v)/2
  return `M${x} ${y} C${x} ${my} ${u} ${my} ${u} ${v}`
}

export default function Skills({go,interact,vertical,height=520}){
  const [active,select]=useState([0,0])
  const detailId=useId()
  const [level,index]=active
  const positions=vertical?compactPositions(height):wide
  const width=vertical?640:skillsWidth
  const connection=vertical?verticalPath:horizontalPath
  const headingRows=[58,(positions[0][0][1]+positions[1][0][1])/2-9]
  const linked=(layer,i,j)=>{
    if(layer===level)return index===i
    if(layer+1===level)return index===j
    return true
  }
  const [name,ActiveIcon,description]=groups[level][index]
  return <div className={'branch-view skill-flow '+(vertical?'vertical':'horizontal')}
    style={{width,height}}>
    <h2>{sections[2].title}</h2>
    {(vertical?columns.slice(0,2):columns).map((title,k)=>
      <div className="skill-heading" key={title}
        style={vertical?{left:320,top:headingRows[k]}:{left:k===0?82:wide[k][0][0]}}>
        {title}
      </div>
    )}
    <svg className="skill-paths" viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      {positions.slice(0,-1).map((row,k)=>row.map((start,i)=>positions[k+1].map((end,j)=>{
        const path=connection(start,end,k,i,j,positions)
        const highlighted=linked(k,i,j)
        const dimmed=k===0&&(!highlighted||level===3)
        return <g key={k+'-'+i+'-'+j} className={highlighted?'linked':''} data-stage={k}>
          <path d={path} className={dimmed?'dimmed':undefined}/>
          {highlighted&&!dimmed&&<path className="impulse" d={path} pathLength="100"
            style={{animationDelay:-(i*.33+j*.21+k*.52)+'s'}}/>}
        </g>
      })))}
    </svg>
    {groups.map((group,k)=><div key={columns[k]} role="group" aria-label={columns[k]}>
      {group.map(([label,Icon,,to],i)=>{
        const [left,top]=positions[k][i]
        const selected=k===level&&i===index
        const related=Math.abs(k-level)===1
        function choose(){
          interact()
          if(!selected)select([k,i])
        }
        return <button key={label} type="button" className={'skill-point layer-'+k}
          style={{left,top}} data-current={selected} data-related={related||undefined}
          aria-pressed={to?undefined:selected} aria-controls={to?undefined:detailId}
          onPointerEnter={e=>{if(e.pointerType==='mouse')choose()}}
          onFocus={choose} onClick={()=>to?go(to):choose()}>
          <span><Icon size={k===2?34:k===0?24:19} strokeWidth={1.75} aria-hidden="true"/></span>
          <b>{label}</b>{to&&<ArrowUpRight size={15} aria-hidden="true"/>}
        </button>
      })}
    </div>)}
    <output id={detailId} data-layer={level} aria-live="polite" aria-atomic="true">
      <strong><ActiveIcon size={18} aria-hidden="true"/>{name}</strong>
      {description}
    </output>
  </div>
}
