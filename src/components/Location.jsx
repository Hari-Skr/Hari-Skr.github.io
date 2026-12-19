import {useEffect, useId, useRef, useState} from 'react'
import {createPortal} from 'react-dom'
import {MapPin, MousePointerClick} from 'lucide-react'
import {profile} from '../data/portfolio'
import '../styles/location.css'

export default function Location() {
  const trigger = useRef(null)
  const [anchor, setAnchor] = useState(null)
  const id = useId()
  const joke = profile.locationJoke

  function show() {
    const {top, bottom, left, width} = trigger.current.getBoundingClientRect()
    const above = top > 230 || top > window.innerHeight - bottom
    setAnchor({
      '--center': left + width / 2 + 'px',
      ...(above ? {bottom: window.innerHeight - top + 8} : {top: bottom + 8}),
    })
  }

  useEffect(() => {
    if (!anchor) return
    const hide = () => setAnchor(null)
    function dismiss(event) {
      if (!trigger.current?.contains(event.target)) hide()
    }
    function escape(event) {
      if (event.key !== 'Escape') return
      event.preventDefault()
      hide()
    }
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', dismiss)
    window.addEventListener('resize', hide)
    window.addEventListener('scroll', hide, true)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', dismiss)
      window.removeEventListener('resize', hide)
      window.removeEventListener('scroll', hide, true)
    }
  }, [anchor])

  return <>
    <button type="button" className="location-joke" ref={trigger} aria-describedby={anchor ? id : undefined}
      onPointerEnter={event => { if (event.pointerType === 'mouse') show() }}
      onPointerLeave={event => { if (event.pointerType === 'mouse') setAnchor(null) }}
      onFocus={event => { if (event.target.matches(':focus-visible')) show() }}
      onBlur={() => setAnchor(null)}
      onClick={() => anchor ? setAnchor(null) : show()}>
      <MapPin aria-hidden="true"/>
      <span>{profile.location}</span>
      <MousePointerClick aria-hidden="true"/>
    </button>
    {anchor && createPortal(
      <span id={id} role="tooltip" className="location-reply" style={anchor}>
        <img src={'/side-quests/' + joke.image} alt="" width="1280" height="720"/>
        <span lang="ml">{joke.line}</span>
        <span lang="ml-Latn">{joke.transliteration}</span>
      </span>,
      document.body
    )}
  </>
}
