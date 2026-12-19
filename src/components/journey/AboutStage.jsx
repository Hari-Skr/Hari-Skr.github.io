import ui from '../../content/portfolio/AboutStage.json'
import { BrainCircuit, Network } from 'lucide-react'
import { about } from '../../data/portfolio'

const operatingRange = [
  {
    title: ui.backend,
    detail: ui.backendDetail,
  },
  {
    title: ui.data,
    detail: ui.dataDetail,
  },
  {
    title: ui.ai,
    detail: ui.aiDetail,
  },
]

const profileNotes = [
  {
    label: ui.work,
    detail: about.approach,
    Icon: Network,
  },
  {
    label: ui.exploring,
    detail: ui.exploringDetail,
    Icon: BrainCircuit,
  },
]

export default function AboutStage() {
  return (
    <section className="about-profile" data-reveal aria-labelledby="about-heading">
      <div className="about-profile-lead">
        <h2 id="about-heading">{ui.title} <span>/</span> {ui.accent}</h2>
        <p>{ui.description}</p>
        <div className="about-range-list" aria-label={ui.range}>
          {operatingRange.map(({ title, detail }, index) => (
            <article key={title}>
              <span>0{index + 1}</span>
              <div>
                <strong>{title}</strong>
                <small>{detail}</small>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="about-profile-notes">
        {profileNotes.map(({ label, detail, Icon }, index) => (
          <article className="about-profile-note" key={label}>
            <span>0{index + 1}</span>
            <Icon aria-hidden="true" size={24} strokeWidth={1.6} />
            <div>
              <h3>{label}</h3>
              <p>{detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
