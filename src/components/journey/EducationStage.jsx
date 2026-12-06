import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowLeft, BookOpen, GraduationCap, Medal, School } from 'lucide-react'
import { education, schoolResults } from '../../data/portfolio'

const levels = {
  education: { label: 'Education', Icon: BookOpen, children: ['school', 'degree'] },
  school: { label: 'High School', Icon: School, parent: 'education', children: ['tenth', 'twelfth'] },
  degree: { label: 'Undergraduate', Icon: GraduationCap, parent: 'education', children: ['medal'] },
  medal: { label: 'Silver Medal', Icon: Medal, parent: 'degree', children: [] },
}

export default function EducationStage() {
  const [level, setLevel] = useState('education')
  const [hovered, setHovered] = useState(null)
  const [focused, setFocused] = useState(null)
  const focusNext = useRef(null)
  const tree = useRef(null)
  const resultId = hovered ?? focused
  const record = schoolResults[resultId]
  const { label, Icon, parent, children } = levels[level]

  useLayoutEffect(() => {
    if (focusNext.current) {
      tree.current.querySelector(`[data-target="${focusNext.current}"]`)?.focus({ preventScroll: true })
      focusNext.current = null
    }
  }, [level])

  function move(next, focus) {
    focusNext.current = focus
    setHovered(null)
    setFocused(null)
    setLevel(next)
  }

  return <section ref={tree} className="education-tree" aria-label="Education graph"
    onKeyDown={e => {
      if (e.key === 'Escape' && parent) { e.preventDefault(); move(parent, level) }
    }}>
    <div className="education-root" key={level}>
      <span className="education-symbol"><Icon size={30} strokeWidth={1.5}/></span>
      <h2>{label}</h2>
    </div>
    {children.length > 0 && <div className="education-branches" data-count={children.length} key={level + '-branches'}>
      {children.map(id => {
        const leaf = schoolResults[id]
        const ChildIcon = levels[id]?.Icon
        return <div className="education-limb" key={id}>
          <button type="button" className="education-child" data-target={id}
            aria-describedby={leaf && resultId === id ? 'education-result' : undefined}
            onPointerEnter={leaf ? () => setHovered(id) : undefined}
            onPointerLeave={leaf ? () => setHovered(null) : undefined}
            onFocus={leaf ? () => setFocused(id) : undefined}
            onBlur={leaf ? () => setFocused(null) : undefined}
            onClick={() => leaf ? setFocused(id) : move(id, 'back')}>
            <span className="education-terminal">{ChildIcon ? <ChildIcon size={25}/> : leaf.numeral}</span>
            <span>{leaf?.label ?? levels[id].label}</span>
          </button>
        </div>
      })}
    </div>}
    <div className="education-readout" aria-live="polite">
      {record && <article id="education-result">
        <h3>{record.score} <small>{record.subtitle}</small></h3>
        <p>{record.achievement}</p><p>{record.subjects}</p>
      </article>}
      {level === 'degree' && <article><h3>{education.degree}</h3><p>{education.specialization}</p><p>{education.university} · {education.period}</p><a href="/knowledge-graph.html#undergraduate">View education and recognition</a></article>}
      {level === 'medal' && <article><h3>Silver Medal for Academic Excellence</h3><p>Second in the program · 9.61 CGPA</p><p>{education.degree} · {education.university}</p></article>}
    </div>
    {parent && <button className="education-back" type="button" data-target="back" onClick={() => move(parent, level)}>
      <ArrowLeft size={16}/> Back to {levels[parent].label}
    </button>}
  </section>
}
