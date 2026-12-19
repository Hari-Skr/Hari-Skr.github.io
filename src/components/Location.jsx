import {useEffect, useId, useState} from 'react'
import {ArrowUpRight, MapPin} from 'lucide-react'
import {profile} from '../data/portfolio'
import '../styles/location.css'

const mapUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(profile.location)

export default function Location() {
  const [visible, setVisible] = useState(false)
  const id = useId()

  useEffect(() => {
    if (!visible) return
    function escape(event) {
      if (event.key !== 'Escape') return
      event.preventDefault()
      setVisible(false)
    }
    document.addEventListener('keydown', escape)
    return () => document.removeEventListener('keydown', escape)
  }, [visible])

  return <div className="location-joke">
    <a href={mapUrl} target="_blank" rel="noopener noreferrer"
      aria-label={profile.location + ' · ' + profile.locationMapLabel} aria-describedby={visible ? id : undefined}
      onPointerEnter={event => { if (event.pointerType === 'mouse') setVisible(true) }}
      onPointerLeave={() => setVisible(false)}
      onFocus={event => { if (event.target.matches(':focus-visible')) setVisible(true) }}
      onBlur={() => setVisible(false)}
      onClick={() => setVisible(false)}>
      <MapPin aria-hidden="true"/>
      <span>{profile.location}</span>
      <ArrowUpRight aria-hidden="true"/>
    </a>
    {visible && <span id={id} role="tooltip" lang="ml" className="location-reply">
      {profile.locationJoke.line}
    </span>}
  </div>
}
