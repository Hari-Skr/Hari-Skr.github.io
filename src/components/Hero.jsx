import AboutStage from './journey/AboutStage'
import JourneyEntrance from './JourneyEntrance'

export default function Hero() {
  return <section className="map-intro" id="top">
    <div className="shell">
      <JourneyEntrance />
      <div id="about"><AboutStage/></div>
    </div>
  </section>
}
