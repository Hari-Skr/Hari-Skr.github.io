// Public copy for the graph. Shared facts and external links live in portfolio.js.
export const identity = {
  chess: 'https://www.chess.com/member/hari-skr',
  role: 'Backend & AI Engineer',
  prompt: 'My process',
  approach: 'From problem to release',
  greeting: 'Hello world, I\'m',
  aside: 'A brain map of what I know, what I’ve built,\nand what I’m exploring.',
  offDuty: 'Off duty, still curious',
  work: [
    'I build APIs and the services behind them.',
    'I build data pipelines for AI systems.',
    'I fine-tune models and deploy them in the cloud.',
    'I keep asking why until I can explain it simply.',
  ],
}

// The keys match the graph node IDs. The hint also appears in the overview.
export const sections = [
  { label: 'Profile', title: identity.approach, hint: 'Five questions that guide my work' },
  { label: 'University', title: 'Computer science', hint: 'Amrita Vishwa Vidyapeetham' },
  { label: 'Skills', title: 'Technical skills', hint: 'From algorithms to infrastructure' },
  { label: 'Experience', title: 'Experience', hint: 'Data engineering and applied AI' },
  { label: 'Projects', title: 'Selected projects', hint: 'Developer tools, AI applications and simulations' },
  { label: 'Certifications', title: 'Certifications', hint: 'DataCamp · freeCodeCamp · CodeChef' },
  { label: 'Contact', title: 'Get in touch', hint: 'Email, GitHub, and socials' },
  { label: 'School', title: 'School education', hint: 'CBSE · Computer science' },
  { label: 'Mentoring', title: 'ACM mentoring', hint: 'Intercampus AI Student Interest Group' },
  { label: 'Off duty', title: 'Off duty', hint: 'What I do when I\'m bored' },
]

// Visitor, Hari, visitor. Keep each line short enough for the packet.
export const handshake = [
  ['SYN', 'Hari, can I share an idea?'],
  ['SYN–ACK', 'I’m listening.'],
  ['ACK', 'What if we could…'],
]

export const decisions = [
  ['Define', 'Who’s getting stuck, and what are they trying to do?'],
  ['Design', 'Where should the data live, and who needs to see it?'],
  ['Build', 'What’s the smallest version I can build end to end?'],
  ['Test', 'If a service times out, can someone safely try again?'],
  ['Release', 'How will I know if the change helped?'],
]

export const projectNotes = {
  StratLog: {
    title: 'Project discovery',
    detail: 'I’m building a place for developers to share the story behind each milestone. I work on publishing, recommendations and the APIs behind both.',
  },
  'Efficiently AI': {
    title: 'Weekly planning',
    detail: 'I built a scheduler that turns a list of unfinished tasks into a plan for the week.',
  },
  Code2Graph: {
    title: 'Code visualization',
    detail: 'I built a tool that turns code or a written explanation into a graph you can explore.',
  },
  AssistAI: {
    title: 'Customer support',
    detail: 'I built a search pipeline that finds relevant support articles, then fine-tuned a model to answer questions using those sources.',
  },
  'Lunar Lander Automation': {
    title: 'Autonomous landing',
    detail: 'I used reinforcement learning to teach an agent to land a spacecraft in a simulator.',
  },
}

export const roleNotes = {
  'Data Engineer Intern': 'I built data pipelines and used generative AI to extract and check the data.',
  'AI R&D Intern': 'I worked on AI agents that retrieve information and built a real-time editor for decision trees.',
  'AI Engineer': 'I build training pipelines and deploy fine-tuned models in the cloud. I also process synthetic data for report generation.',
}

// Add an interest here. A new item without an icon uses the default star.
export const interests = [
  { label: 'Chess', icon: 'knight', title: 'Two moves ahead',
    url: identity.chess, linkLabel: 'Find me on Chess.com',
    detail: 'I usually see the best move just after I’ve made a different one.' },
  { label: 'Puzzles', icon: 'puzzle', title: 'Just one more',
    detail: 'I close the game. My brain keeps playing.' },
  { label: 'Movies', icon: 'film', title: 'Movie night',
    detail: 'I like guessing the ending. I like being wrong even more.' },
  { label: 'Science docs', icon: 'science', title: 'One question leads to another',
    detail: 'I start a science documentary with one question and finish it with five more.' },
  { label: 'Sleep', icon: 'moon', title: 'Professional sleeper',
    detail: 'Years of experience. Flexible hours. Available for overtime.' },
]
