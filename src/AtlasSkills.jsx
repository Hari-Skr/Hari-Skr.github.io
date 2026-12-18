import {useState} from 'react'
import {
  ArrowUpRight, BrainCircuit, BriefcaseBusiness, Code2, Cpu, Database,
  UsersRound, Layers, Network, Boxes, SlidersHorizontal,
} from 'lucide-react'
import {skillGroups} from './data/portfolio'
import {sections} from './data/atlasCopy'

const groups = [
  [
    ['Core CS', Cpu, 'Algorithms · Concurrency · Networks'],
    ['System design', Network, 'Architecture · Reliability · Scalability'],
    ['AI / ML', BrainCircuit, 'Context enrichment · Evaluation · Optimization'],
  ],
  [
    ['Languages', Code2, 'Python · TypeScript · Go · C++'],
    ['Frameworks', Boxes, 'React · FastAPI · Django · Elysia · Express'],
    ['Data', Database, skillGroups[1].skills.join(' · ')],
    ['ML tools', SlidersHorizontal, skillGroups[2].skills.slice(0,4).join(' · ')],
  ],
  [['Collaboration', UsersRound, 'I work with the team to define the problem, test ideas and review what changed.']],
  [
    ['Projects', Layers, 'See what I’ve built with these tools.', 4],
    ['Experience', BriefcaseBusiness, 'See where I’ve applied these skills at work.', 3],
  ],
]

// The diagram and hit areas share one layout, even when the graph turns vertical.
const columns = ['Foundations','Tools','Teamwork','In practice']
const wide = [
  [[66,154],[66,265],[66,376]],
  [[282,142],[282,224],[282,306],[282,388]],
  [[494,265]],
  [[692,198],[692,332]],
]
const compact = [
  [[100,96],[320,96],[540,96]],
  [[83,213],[241,213],[399,213],[557,213]],
  [[320,330]],
  [[167,422],[473,422]],
]
// End curves at the node boundaries so the signal is visible for the full trip.
const radii = {horizontal:[28,74,44,83],vertical:[27,27,28,27]}
function connection([x,y],[u,v],vertical,k){
  const half=radii[vertical?'vertical':'horizontal']
  if(vertical){
    y+=half[k]
    v-=half[k+1]
  }else{
    x+=half[k]
    u-=half[k+1]
  }
  const mx=(x+u)/2, my=(y+v)/2
  return vertical
    ? `M${x} ${y} C${x} ${my} ${u} ${my} ${u} ${v}`
    : `M${x} ${y} C${mx} ${y} ${mx} ${v} ${u} ${v}`
}

export default function Skills({go,interact,mobile}){
  const [active,select]=useState([2,0])
  const [level,index]=active
  const positions=mobile?compact:wide
  const linked=(layer,i,j)=>{
    if(layer===2)return level!==3||index===j
    if(level===0&&layer===0)return index===i
    if(level===1)return layer===0?index===j:index===i
    return true
  }
  const [name,,description]=groups[level][index]
  return <div className={'branch-view skill-flow '+(mobile?'vertical':'horizontal')}>
    <h2>{sections[2].title}</h2>
    {!mobile&&columns.map((title,k)=>
      <div className="skill-heading" style={{left:wide[k][0][0]}} key={title}>{title}</div>
    )}
    <svg className="skill-paths" viewBox={mobile?'0 0 640 520':'0 0 780 520'} aria-hidden="true">
      {positions.slice(0,-1).map((row,k)=>row.map((start,i)=>positions[k+1].map((end,j)=>{
        const path=connection(start,end,mobile,k)
        return <g key={k+'-'+i+'-'+j} className={linked(k,i,j)?'linked':''} data-stage={k}>
          <path d={path}/>
          <path className="impulse" d={path} pathLength="100" style={{animationDelay:-(i*.33+j*.21+k*.52)+'s'}}/>
        </g>
      })))}
    </svg>
    {groups.map((group,k)=>group.map(([label,Icon,,to],i)=>{
      const [left,top]=positions[k][i]
      const selected=k===level&&i===index
      function choose(){
        interact()
        if(!selected)select([k,i])
      }
      return <button key={label} className={'skill-point layer-'+k}
        style={{left,top}} data-current={selected}
        aria-pressed={to?undefined:selected} aria-describedby="skill-detail"
        onPointerEnter={e=>{if(e.pointerType==='mouse')choose()}}
        onFocus={choose} onClick={()=>to?go(to):choose()}>
        <span><Icon size={k===2?34:k===0?24:19} strokeWidth={1.75}/></span>
        <b>{label}</b>{to&&<ArrowUpRight size={15}/>}
      </button>
    }))}
    <output id="skill-detail" aria-live="polite">
      <strong>{name}</strong>{description}
    </output>
  </div>
}
