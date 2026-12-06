import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/portfolio'

export default function JourneyEntrance({ onExplore }) {
  return <section className="journey-entrance" aria-labelledby="entrance-name">
    <div className="entrance-copy">
      <p className="entrance-location"><span />{profile.location}</p>
      <div className="entrance-identity">
        <h1 id="entrance-name">S Hari <em>Sankar.</em></h1>
        <p className="entrance-role">{profile.role}</p>
      </div>
      <p className="entrance-approach">I turn research into software, building the backends and data pipelines that bring AI models into production.</p>
      <div className="entrance-actions">
        {onExplore
          ? <button onClick={onExplore}>Explore knowledge graph <ArrowDownRight size={20}/></button>
          : <a href="/knowledge-graph.html#journey">Explore knowledge graph <ArrowDownRight size={20}/></a>}
        <a href={profile.resume} target="_blank" rel="noreferrer">Résumé <ArrowUpRight size={16}/></a>
      </div>
    </div>
  </section>
}
