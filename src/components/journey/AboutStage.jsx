const disciplines = [
  ['Backend engineering', 'APIs, scalability & reliability'],
  ['Data systems', 'ETL pipelines & observability'],
  ['Applied AI', 'Model evaluation & integration'],
]

export default function AboutStage() {
  return <section id="about" className="opening-range" aria-labelledby="range-heading">
    <h2 id="range-heading">Working range</h2>
    <dl>{disciplines.map(([title, detail]) =>
      <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>
    )}</dl>
    <p><strong>Exploring now</strong> Agentic systems, fine-tuning, reinforcement learning and model evaluation.</p>
  </section>
}
