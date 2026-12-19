import skillGroups from '../content/shared/skillGroups.json'

export { default as about } from '../content/portfolio/about.json'
export { default as certifications } from '../content/shared/certifications.json'
export { default as education } from '../content/shared/education.json'
export { default as experience } from '../content/shared/experience.json'
export { default as profile } from '../content/shared/profile.json'
export { default as projects } from '../content/shared/projects.json'
export { skillGroups }
export const modelServing = skillGroups.find(({ id }) => id === 'model-serving')
export const cloudTools = skillGroups.find(({ id }) => id === 'cloud')
