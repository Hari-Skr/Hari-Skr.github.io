import HeroLossLandscape from '../components/HeroLossLandscape'
import { certifications, education, experience, profile, projects } from '../data/portfolio'

const previews = {
  details: ['Applied machine learning', 'I build backend systems for training, evaluating, and serving models.'],
  schooling: [education.degree, education.university + ' · ' + education.specialization, ['Computer science', 'AI / ML'], [3, 1]],
  amrita: ['Silver Medal for Academic Excellence', 'I graduated second in my program at Amrita Vishwa Vidyapeetham with a 9.61 CGPA.', ['Degree', 'Specialization', 'Award'], [1, 1, 1]],
  fork: ['Explore my background', 'Follow coursework, mentoring, or engineering skills into my professional experience.', ['Education', 'Paths', 'Experience'], [1, 3, 1]],
  certs: ['Learning in practice', 'My credentials cover data science, applied ML, Python analytics, and C++ problem solving.', ['Coursework', 'Credentials'], [1, 4]],
  club: ['ACM mentoring', 'Mentoring during college shaped how I explain technical ideas and learn with others.', ['Mentor', 'Peers'], [1, 3]],
  skills: ['Skills & projects', 'PyTorch and Transformers for model training. RAG and backend engineering for deployed applications.', ['Inputs', 'Hidden layer', 'Outputs'], [3, 4, 2]],
  work: ['From data to deployment', 'At Doctreen I built tuning pipelines, scaled synthetic-data ETLs, and served fine-tuned models in the cloud.', ['Data', 'Fine-tune', 'Serve'], [3, 2, 1]],
  contact: ['Build something together', 'I’m open to collaborating on backend systems, data products, and applied AI.', ['Your idea', 'Conversation'], [1, 1]],
}

function SignalDiagram({ labels, counts }) {
  const layers = counts.map((count, i) => Array.from({ length: count }, (_, j) => ({
    x: 55 + i * 200 / (counts.length - 1),
    y: 42 + (j - (count - 1) / 2) * 15,
  })))
  return <svg className="preview-diagram" viewBox="0 0 310 95" role="img" aria-label={labels.join(' to ')}>
    {layers.slice(1).flatMap((targets, i) => layers[i].flatMap((a, j) => targets.map((b, k) => {
      const mid = (a.x + b.x) / 2
      const d = `M${a.x} ${a.y} C${mid} ${a.y},${mid} ${b.y},${b.x} ${b.y}`
      return <g key={`${i}-${j}-${k}`}><path d={d} /><path className="preview-pulse" d={d} pathLength="100" style={{ animationDelay: `${i * .55 + j * .13 + k * .09}s` }} /></g>
    })))}
    {layers.map((layer, i) => <g key={labels[i]}>
      {layer.map(p => <circle key={p.y} cx={p.x} cy={p.y} r="3.7" />)}
      <text x={layer[0].x} y="85" textAnchor="middle">{labels[i]}</text>
    </g>)}
  </svg>
}

export default function NodePreview({ id }) {
  const [title, copy, labels, counts] = previews[id]
  const rows = {
    work: experience.map(role => [role.role, role.company]),
    certs: certifications.map(item => [item.title, item.issuer]),
    schooling: [[education.degree, education.period], ['Specialization', education.specialization]],
    amrita: [['Program rank', '2nd'], ['CGPA', '9.61']],
    contact: [['Email', profile.email], ['Based in', profile.location]],
  }[id]
  return <>
    <h2>{title}</h2>
    <p>{copy}</p>
    {id === 'skills' && <ul className="preview-projects">{projects.filter(p => ['Code2Graph', 'AssistAI'].includes(p.title)).map(p => <li key={p.id}>{p.title}</li>)}</ul>}
    {rows ? <dl className="mini-records">{rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      : id === 'details' ? <HeroLossLandscape /> : <SignalDiagram labels={labels} counts={counts} />}
  </>
}
