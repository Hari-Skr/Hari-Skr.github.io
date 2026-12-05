import { about, certifications, education, experience } from '../data/portfolio'

const summaries = {
  details: {
    title: 'Backend engineering & applied AI',
    copy: about.introduction,
    rows: [['My focus', 'APIs, data pipelines, model training and deployment']],
  },
  schooling: {
    title: education.degree,
    copy: education.university,
    rows: [['Specialization', education.specialization], ['Degree record', education.period]],
  },
  medal: {
    title: 'Silver Medal for Academic Excellence',
    copy: 'I graduated second in my program at Amrita Vishwa Vidyapeetham.',
    rows: [['Program rank', '2nd'], ['CGPA', '9.61']],
  },
  fork: {
    title: 'Alongside my degree',
    copy: 'During college, I worked on independent software projects and earned certifications in data science, machine learning, and problem solving.',
  },
  certs: {
    title: 'Coursework & credentials',
    copy: 'I studied applied machine learning and Python analytics, practiced C++ problem solving, and mentored students through ACM.',
    rows: certifications.slice(0, 2).map(item => [item.title, item.issuer]),
  },
  skills: {
    title: 'What I build',
    copy: 'I use Django and PostgreSQL for backend systems, and PyTorch and Transformers for model training. Two projects show how I put those skills to work.',
    rows: [
      ['Code2Graph', 'Turns code and written logic into explorable knowledge graphs.'],
      ['AssistAI', 'Uses retrieval and semantic search to answer customer support questions.'],
    ],
  },
  work: {
    title: 'From data pipelines to production AI',
    copy: 'My work grew from automating data validation to building retrieval systems, fine-tuning models, and serving them in the cloud.',
    rows: experience.map(item => [item.role, item.period]),
  },
}

export default function NodePreview({ id }) {
  const { title, copy, rows } = summaries[id]
  return <>
    <h2>{title}</h2>
    <p>{copy}</p>
    {rows && <dl className="brief-records">{rows.map(([label, value]) =>
      <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
    )}</dl>}
  </>
}
