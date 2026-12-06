import AboutStage from './journey/AboutStage'
import JourneyEntrance from './JourneyEntrance'
import HeroLossLandscape from './HeroLossLandscape'

export function OpeningPage({ onExplore }) {
  return <div className="portfolio-opening">
    <JourneyEntrance onExplore={onExplore} />
    <HeroLossLandscape />
    <AboutStage />
  </div>
}

export default function Hero() {
  return <section className="map-intro" id="top">
    <div className="shell"><OpeningPage /></div>
  </section>
}
