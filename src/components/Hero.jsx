import ui from '../content/portfolio/Hero.json'
import { ArrowDown, ArrowUpRight, FileUser } from 'lucide-react'
import { profile } from '../data/portfolio'
import HeroLossLandscape from './HeroLossLandscape'
import TypingHeadline from './TypingHeadline'
import AboutStage from './journey/AboutStage'
import Location from './Location'

export default function Hero() {
  const scrollToExplore = (event) => {
    event.preventDefault()
    const experienceSection = document.getElementById('experience')
    if (!experienceSection) return

    const target = experienceSection.querySelector('.stage-kicker')
      ?? experienceSection.querySelector('.stage-heading')
      ?? experienceSection
    const usesTopNav = !window.matchMedia('(min-width: 1441px) and (min-height: 700px)').matches
    const offset = usesTopNav
      ? (document.querySelector('.nav')?.getBoundingClientRect().bottom ?? 70) + 24
      : 32
    const top = window.scrollY + target.getBoundingClientRect().top - offset

    window.history.pushState(null, '', '#experience')
    window.scrollTo({ top: Math.max(0, Math.round(top)), behavior: 'smooth' })
  }

  return (
    <section className="hero" id="top">
      <div className="hero-ambient" aria-hidden="true" />
      <div className="hero-scanline" aria-hidden="true" />
      <div className="shell hero-layout">
        <div className="hero-content" data-reveal>
          <p className="eyebrow">
            <span />
            <b>{profile.role}</b>
          </p>
          <TypingHeadline />
          <Location/>
          <div className="hero-intro">
            <ul className="hero-summary" aria-label={ui.summary}>
              {profile.summaryPoints.map((point) => <li key={point}>{point}</li>)}
            </ul>
            <div className="hero-actions">
              <a
                className="catchy-contact-btn hero-explore-btn"
                href="#experience"
                onClick={scrollToExplore}
              >
                <span className="btn-beam" aria-hidden="true" />
                <span className="btn-surface">
                  <span>{ui.explore}</span>
                  <span className="btn-arrow-badge">
                    <ArrowDown size={15} />
                  </span>
                </span>
              </a>
              <a
                className="button button-outline button-resume"
                href={profile.resume || "https://rxresu.me/harisankar.builds/hari-sankar-ai-engineer"}
                target="_blank"
                rel="noreferrer"
              >
                <span className="button-resume-icon" aria-hidden="true">
                  <FileUser size={16} strokeWidth={1.9} />
                </span>
                {ui.resume}
                <ArrowUpRight className="button-external-icon" size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <HeroLossLandscape />
      </div>
      <div className="shell hero-about-shell" id="about">
        <AboutStage />
      </div>
      {/* <a className="hero-scroll-cue" href="#about" aria-label="Scroll to about section">
        <span>Scroll to explore</span>
        <ArrowUpRight size={15} aria-hidden="true" />
      </a> */}
    </section>
  )
}
