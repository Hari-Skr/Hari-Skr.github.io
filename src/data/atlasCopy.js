// Public copy for the graph. Shared facts and external links live in portfolio.js.
export const identity = {
  brand: 'Hari.Mind',
  role: 'Backend & AI Engineer',
  approach: 'Engineering approach',
}

// The keys match the graph node IDs. The hint also appears in the overview.
export const sections = [
  { label: 'Profile', title: identity.approach, hint: 'Five decisions behind a release' },
  { label: 'University', title: 'Computer science', hint: 'Amrita Vishwa Vidyapeetham' },
  { label: 'Skills', title: 'Technical skills', hint: 'From algorithms to infrastructure' },
  { label: 'Experience', title: 'Experience', hint: 'Data engineering and applied AI' },
  { label: 'Projects', title: 'Selected projects', hint: 'Developer tools, AI applications and simulations' },
  { label: 'Certifications', title: 'Certifications', hint: 'DataCamp · freeCodeCamp · CodeChef' },
  { label: 'Contact', title: 'Contact', hint: 'Email, professional profiles and résumé' },
  { label: 'School', title: 'School education', hint: 'CBSE · Computer science' },
  { label: 'Mentoring', title: 'ACM mentoring', hint: 'Intercampus AI Student Interest Group' },
]

export const decisions = [
  ['Define', 'What should the user be able to do?'],
  ['Design', 'Where should the data live, and who needs access?'],
  ['Build', 'What is the smallest version that works end to end?'],
  ['Test', 'What happens when a dependency fails?'],
  ['Release', 'Which signals will tell us the release is working?'],
]

export const projectNotes = {
  StratLog: {
    title: 'Project discovery',
    detail: 'Developers publish milestones as technical stories. I built the publishing tools, backend APIs and recommendation engine.',
  },
  'Efficiently AI': {
    title: 'Weekly planning',
    detail: 'I built a scheduler that turns a loose list of tasks into a weekly plan.',
  },
  Code2Graph: {
    title: 'Code visualization',
    detail: 'I connected a language model to a Django API that maps relationships in code and written logic.',
  },
  AssistAI: {
    title: 'Customer support',
    detail: 'I built a semantic search pipeline and fine-tuned a language model to answer questions using retrieved support material.',
  },
  'Lunar Lander Automation': {
    title: 'Autonomous landing',
    detail: 'I trained a reinforcement learning agent to land a spacecraft in simulation. Training converged within 300 episodes.',
  },
}

export const roleNotes = {
  'Data Engineer Intern': 'I built data pipelines and used generative AI to automate extraction and validation.',
  'AI R&D Intern': 'I developed retrieval agents and built a real-time editor for decision trees.',
  'AI Engineer': 'I build model tuning pipelines, scale synthetic data processing for report generation and deploy fine-tuned models in the cloud.',
}
