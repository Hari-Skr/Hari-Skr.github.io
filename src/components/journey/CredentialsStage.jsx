import ui from '../../content/portfolio/CredentialsStage.json'
import { ArrowRight, ArrowUpRight, BookOpenCheck, UsersRound } from 'lucide-react'
import { certifications } from '../../data/portfolio'
import { StageHeading } from './Stage'

export default function CredentialsStage() {
  return (
    <>
      <StageHeading
        kicker={ui.kicker}
        title={ui.title}
        accent={ui.accent}
        description={ui.description}
      />
      <section className="learning-system" data-reveal aria-label={ui.region}>
        <header className="learning-system-bar">
          <span><i /> {ui.signal}</span>
          <small>{ui.count}</small>
        </header>

        <div className="learning-system-grid">
          <section className="coursework-stack" aria-labelledby="coursework-title">
            <div className="learning-column-heading">
              <div>
                <BookOpenCheck size={17} strokeWidth={1.7} aria-hidden="true" />
                <h3 id="coursework-title">{ui.coursework}</h3>
              </div>
              <span>{ui.input}</span>
            </div>

            <div className="coursework-list">
            {certifications.map((certification, index) => (
              <a
                className="course-signal"
                href={certification.href}
                target="_blank"
                rel="noreferrer"
                key={certification.title}
                style={{ '--signal-index': index }}
              >
                <span className="course-index">0{index + 1}</span>
                <div className="course-copy">
                  <strong>{certification.title}</strong>
                  <span>
                    <small>{certification.issuer}</small>
                    <i>{certification.focus}</i>
                  </span>
                </div>
                <ArrowUpRight size={16} aria-hidden="true" />
                <b aria-hidden="true" />
              </a>
            ))}
            </div>
          </section>

          <div className="learning-relay" aria-hidden="true">
            <span>{ui.relay}</span>
            <div className="relay-bus">
              {certifications.map((certification) => <i key={certification.title} />)}
            </div>
            <div className="relay-direction">
              <small>{ui.apply}</small>
              <ArrowRight size={18} strokeWidth={1.5} />
              <small>{ui.explain}</small>
            </div>
          </div>

          <article className="mentor-terminal">
            <div className="mentor-terminal-top">
              <span>{ui.mentoring}</span>
              <small>{ui.period}</small>
            </div>

            <div className="mentor-orbit" aria-hidden="true">
              <span><UsersRound size={27} strokeWidth={1.5} /></span>
              <i />
              <i />
              <i />
              <i />
            </div>

            <div className="mentor-terminal-copy">
              <small>{ui.group}</small>
              <h3>{ui.mentorTitle}</h3>
              <p>{ui.mentorDetail}</p>
            </div>

            <footer>
              <span>{ui.initiative}</span>
              <span>{ui.role}</span>
            </footer>
          </article>
        </div>
      </section>
    </>
  )
}
