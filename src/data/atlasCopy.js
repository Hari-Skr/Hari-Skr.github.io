export { default as decisions } from '../content/atlas/decisions.json'
export { default as handshake } from '../content/atlas/handshake.json'
import identity from '../content/atlas/identity.json'
import interestData from '../content/atlas/interests.json'
export { default as projectNotes } from '../content/atlas/projectNotes.json'
export { default as roleNotes } from '../content/atlas/roleNotes.json'
import sectionData from '../content/atlas/sections.json'

export { identity }
export const sections = sectionData.map((section, index) =>
  index === 0 ? { ...section, title: identity.approach } : section,
)
export const interests = interestData.map(item =>
  item.icon === 'knight' ? { ...item, url: identity.chess } : item,
)
