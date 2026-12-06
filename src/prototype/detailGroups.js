import { Blocks, Building2, BriefcaseBusiness, Code2, Database, Medal, FolderGit2, GitCommitHorizontal, UserRound, BadgeCheck, Mail, Link2, BookOpen } from 'lucide-react'
import { about, certifications, education, experience, profile, projects, skillGroups } from '../data/portfolio'

const employers = [
  { company: 'Metro Global Solutions', label: 'METRO', text: 'Shared business services for METRO. My internship focused on ETL pipelines and automated data validation.' },
  { company: 'Doctreen', label: 'Doctreen', text: 'Builds AI tools for structured radiology reports. My work spans retrieval systems, model tuning and cloud deployment.' },
]

const contributions = {
  'Data Engineer Intern': [
    ['ETL pipelines', 'Engineered pipelines for data validation and extraction.'],
    ['Validation automation', 'Used generative AI to automate complex validation and extraction steps.'],
  ],
  'AI R&D Intern': [
    ['Retrieval systems', 'Engineered agent-driven retrieval-augmented generation systems.'],
    ['Decision tree editor', 'Developed a real-time, full-stack decision tree editor.'],
  ],
  'AI Engineer': [
    ['Model tuning', 'Researched and built machine-learning pipelines for model tuning.'],
    ['Synthetic data', 'Scaled synthetic data ETLs for high-volume report generation.'],
    ['Cloud serving', 'Served fine-tuned models in the cloud.'],
  ],
}

const languages = new Set(['Python','TypeScript','JavaScript','C++','Go'])
const frameworks = new Set(['React','Django','Tailwind','OpenAI Gym'])

function skillLinks(stack) {
  const links = {}
  for (const technology of stack) {
    const group = languages.has(technology) ? 'Programming' : frameworks.has(technology) ? 'Frameworks' : 'Other'
    if (!links[group]) links[group] = []
    links[group].push(technology)
  }
  return links
}

export const detailGroups = {
  intro: [
    { label: 'About me', kind: 'Profile', Icon: UserRound, text: about.introduction, detail: profile.location },
    { label: 'How I work', kind: 'Approach', Icon: Blocks, text: about.approach },
    { label: 'Mentoring', kind: 'Community', Icon: BookOpen, text: about.outsideDelivery },
  ],
  certs: certifications.map(item => ({label:item.title, kind:item.issuer, Icon:BadgeCheck,
    text:item.focus, url:item.href, action:'View credential'})),
  contact: [
    {label:'Email', Icon:Mail, kind:'Contact', text:profile.email, url:'mailto:'+profile.email, action:'Write an email'},
    ...[['GitHub',profile.github],['LinkedIn',profile.linkedin],['Résumé',profile.resume]].map(([label,url]) =>
      ({label,url,kind:'Profile',Icon:Link2,text:profile.name,action:'Open '+label})),
  ],
  degree: [
    { label: 'Silver Medal', category:'award', kind: 'Academic recognition', Icon: Medal, text: education.award, detail: education.period, x: 1, y: -.85 },
  ],
  work: employers.map(({ company, label, text }, index) => {
    const roles = experience.filter(item => item.company === company)
    return { label, title: company, side:index ? 1 : -1, category:'company', kind: 'Company', Icon: Building2, logo: roles[0].logo.src,
      text, detail: roles.map(item => item.role).join(' → '), url: roles[0].website,
      children: roles.map(item => ({
        children: contributions[item.role].map(([label,text]) => ({label,text,kind:item.company+' · '+item.role,Icon:GitCommitHorizontal,detail:item.period})),
        label: item.role, category:'role', kind: item.company, title: item.role, Icon: BriefcaseBusiness,
        text: item.summary, detail: item.period, url: item.website, linkLabel: company, logo: item.logo.src,
      })), x: index ? 1 : -1, y: -.55 }
  }),
  skills: [
    {label:'Projects', kind:'Selected work', Icon:FolderGit2, text:'Explore the projects I built, my contribution and the technologies behind each one.',
      children:projects.map(project => ({
        label:project.title, category:'project', links:skillLinks(project.stack), kind:project.type, Icon:FolderGit2, text:project.summary, detail:project.period,
        children:[
          {label:'My contribution',kind:project.title,Icon:GitCommitHorizontal,text:project.contribution},
          {label:'Technology stack',kind:project.title,Icon:Blocks,text:project.stack.join(' · '),
            children:project.stack.map(label => ({label,category:'technology',kind:languages.has(label)?'Programming language':frameworks.has(label)?'Framework / library':'Data & infrastructure',
              Icon:languages.has(label)?Code2:frameworks.has(label)?Blocks:Database,
              text:label+' is part of the technology stack behind '+project.title+'.',detail:project.title,
              logo:({'Python':'python/python-original','TypeScript':'typescript/typescript-original','Go':'go/go-original-wordmark','C++':'cplusplus/cplusplus-original'})[label] ? '/languages/'+({'Python':'python/python-original','TypeScript':'typescript/typescript-original','Go':'go/go-original-wordmark','C++':'cplusplus/cplusplus-original'})[label]+'.svg' : undefined})),
          },
        ],
      }))},
    { label: 'Frameworks', kind: 'Skill group', Icon: Blocks, detail: 'Django · FastAPI · React · Express',
      children:[...frameworks].map(label=>({label, Icon:Blocks, kind:'Framework or library',
        text:'Used in '+projects.filter(project=>project.stack.includes(label)).map(project=>project.title).join(' and ')+'.'})),
      text: 'Code2Graph uses Django to turn code and written logic into explorable graphs.', x: -1, y: -.55 },
    { label: 'Programming', kind: 'Skill group', Icon: Code2, detail: 'Python · TypeScript · Go · C++',
      children: [
        { label: 'Python', asset: 'python/python-original', text: 'AssistAI uses Python for retrieval and semantic search.' },
        { label: 'TypeScript', asset: 'typescript/typescript-original', text: 'StratLog uses TypeScript for its developer-facing application.' },
        { label: 'Go', asset: 'go/go-original-wordmark', text: 'One of the languages in my systems programming toolkit.' },
        { label: 'C++', asset: 'cplusplus/cplusplus-original', text: 'I use C++ for algorithmic problem solving.' },
      ].map(({ label, asset, text }) => ({ label, kind: 'Programming language', text, logo: '/languages/' + asset + '.svg' })).concat({label:'JavaScript',kind:'Programming language',Icon:Code2,text:'Used in Efficiently AI alongside Python and Django.'}),
      text: 'Python powers retrieval in AssistAI. TypeScript supports the StratLog application.', x: 0, y: -1.35 },
    { label: 'Other', children:skillGroups.filter(group=>group.id!=='software').map(group=>({
      label:group.label,kind:'Skill group',Icon:Database,text:group.skills.join(' · ')})), kind: 'Data & infrastructure', Icon: Database, detail: 'PostgreSQL · Docker · ETL',
      text: 'StratLog combines PostgreSQL storage with Docker infrastructure.', x: 1, y: -.55 },
  ],
}
