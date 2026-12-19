import ui from '../content/portfolio/Footer.json'
import anime from 'animejs'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react'
import { profile } from '../data/portfolio'
import { Logo } from './Header'

export default function Footer() {
  const [copied, setCopied] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const buttonRef = useRef(null)
  const timeoutRef = useRef(null)
  const channelRef = useRef(null)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.clearTimeout(timeoutRef.current)
      timeoutRef.current = window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const handleMouseMove = (e) => {
    if (!buttonRef.current) return
    const rect = buttonRef.current.getBoundingClientRect()
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  useEffect(() => {
    if (!channelRef.current) return

    const channelEl = channelRef.current
    const isVertical = window.matchMedia('(max-width: 720px)').matches
    const channelSize = isVertical ? (channelEl.offsetHeight || 240) : (channelEl.offsetWidth || 280)
    const travelDist = Math.max(120, Math.round(channelSize / 2) + 8)
    const expandedWidth = isVertical ? Math.min(254, Math.round(channelSize * 0.88)) : 254
    const expandedHeight = 48

    const packetEls = channelEl.querySelectorAll('.handshake-packet')

    const tl = anime.timeline({
      loop: true,
      autoplay: true,
    })

    packetEls.forEach((packetEl) => {
      const packetBox = packetEl.querySelector('.packet-box')
      const packetCubeSheen = packetEl.querySelector('.packet-cube-sheen')
      const packetContent = packetEl.querySelector('.packet-content')
      const isInbound = packetEl.classList.contains('packet-inbound')

      const startVal = isInbound ? travelDist : -travelDist
      const endVal = isInbound ? -travelDist : travelDist

      // Set initial positions
      anime.set(packetEl, {
        translateX: isVertical ? '0px' : `${startVal}px`,
        translateY: isVertical ? `${startVal}px` : '0px',
        opacity: 0,
      })
      anime.set(packetBox, {
        width: '12px',
        height: '12px',
        borderRadius: '3px',
      })
      anime.set(packetCubeSheen, {
        opacity: 1,
      })
      anime.set(packetContent, {
        opacity: 0,
        scale: 0.95,
      })

      // 1. UPRIGHT CUBE STARTS & GLIDES TO MIDDLE (CENTER)
      tl.add({
        targets: packetEl,
        translateX: isVertical ? 0 : [startVal, 0],
        translateY: isVertical ? [startVal, 0] : 0,
        opacity: [0, 1],
        duration: 580,
        easing: 'easeOutCubic',
      })

      // 2. MIDWAY AT CENTER: CUBE EXPANDS OUTWARD INTO COMPACT CARD & SHEEN FADES
      .add({
        targets: packetBox,
        width: ['12px', `${expandedWidth}px`],
        height: ['12px', `${expandedHeight}px`],
        borderRadius: ['3px', '10px'],
        duration: 480,
        easing: 'easeOutBack(1.25)',
      }, '+=20')
      .add({
        targets: packetCubeSheen,
        opacity: [1, 0],
        duration: 260,
        easing: 'linear',
      }, '-=440')

      // 3. MESSAGE TEXT IS SHOWN
      .add({
        targets: packetContent,
        opacity: [0, 1],
        scale: [0.96, 1],
        duration: 240,
        easing: 'easeOutQuad',
      }, '-=220')

      // 4. HOLD MESSAGE FOR READING (~1900ms delay), THEN FADE TEXT OUT
      .add({
        targets: packetContent,
        opacity: [1, 0],
        scale: [1, 0.96],
        duration: 200,
        delay: 1900,
        easing: 'easeInQuad',
      })

      // 5. CARD RETRACTS SYMMETRICALLY BACK INTO UPRIGHT CUBE & SHEEN FADES IN
      .add({
        targets: packetBox,
        width: [`${expandedWidth}px`, '12px'],
        height: [`${expandedHeight}px`, '12px'],
        borderRadius: ['10px', '3px'],
        duration: 440,
        easing: 'easeInOutCubic',
      }, '-=60')
      .add({
        targets: packetCubeSheen,
        opacity: [0, 1],
        duration: 260,
        easing: 'linear',
      }, '-=360')

      // 6. UPRIGHT CUBE TRAVELS TO DESTINATION PORT AND ENTERS
      .add({
        targets: packetEl,
        translateX: isVertical ? 0 : [0, endVal],
        translateY: isVertical ? [0, endVal] : 0,
        opacity: [1, 0],
        duration: 580,
        easing: 'easeInCubic',
      }, '+=30')
    })

    return () => {
      tl.pause()
    }
  }, [])

  return (
    <footer className="footer" id="contact">
      <div className="shell footer-shell" data-reveal>
        <div className="footer-contact-grid">
          <div className="footer-lead">
            <p className="footer-eyebrow">{ui.contact}</p>

            <h2 className="footer-headline">
              {ui.title} <span>{ui.verb}</span>
              <br />
              <em>{ui.accent}</em>
            </h2>

            <p className="footer-intro">
              {ui.description}
            </p>

            <div className="footer-actions">
              <a
                ref={buttonRef}
                className="catchy-contact-btn"
                href={`mailto:${profile.email}`}
                onMouseMove={handleMouseMove}
                style={{
                  '--mouse-x': `${mousePos.x}px`,
                  '--mouse-y': `${mousePos.y}px`,
                }}
              >
                <span className="btn-beam" aria-hidden="true" />
                <span className="btn-surface">
                  <span className="btn-glow-follower" aria-hidden="true" />
                  <span className="btn-icon-wrap">
                    <Mail className="btn-icon-mail" size={18} />
                    <Send className="btn-icon-send" size={16} />
                  </span>
                  <span className="btn-label">{ui.email}</span>
                  <span className="btn-arrow-badge">
                    <ArrowUpRight size={15} />
                  </span>
                </span>
              </a>

              <button
                className={`creative-copy-pill ${copied ? 'is-copied' : ''}`}
                type="button"
                onClick={copyEmail}
                aria-label={ui.copyEmail}
              >
                <span className="copy-pill-indicator">
                  {copied ? <Check size={16} className="check-icon" /> : <Copy size={16} />}
                </span>
                <span className="copy-pill-text">
                  {copied ? ui.copied : profile.email}
                </span>
                {copied && <span className="copy-pill-ripple" aria-hidden="true" />}
              </button>
            </div>
          </div>

          <aside className="contact-signal" aria-label={ui.handshake}>
            <span className="contact-signal-status"><i aria-hidden="true" /> {ui.channel}</span>

            <div className="network-handshake" aria-hidden="true">
              <div className="handshake-endpoint handshake-you">
                <span className="handshake-avatar">{ui.visitor}</span>
                <small>{ui.visitorSide}</small>
                <strong>
                  {ui.question} <span className="endpoint-emoji">{ui.ideaEmoji}</span>
                </strong>
                <p>{ui.idea}</p>
              </div>

              <div className="handshake-channel" ref={channelRef}>
                <div className="handshake-wire" aria-hidden="true" />

                <div className="handshake-packet packet-outbound">
                  <div className="packet-box">
                    <div className="packet-cube-sheen" aria-hidden="true" />
                    <div className="packet-content">
                      <span>{ui.syn}</span>
                      <strong>{ui.opening} <span className="packet-emoji">{ui.ideaEmoji}</span></strong>
                      <i aria-hidden="true">→</i>
                    </div>
                  </div>
                </div>

                <div className="handshake-packet packet-inbound">
                  <div className="packet-box">
                    <div className="packet-cube-sheen" aria-hidden="true" />
                    <div className="packet-content">
                      <span>{ui.synAck}</span>
                      <strong>{ui.response} <span className="packet-emoji">{ui.eyesEmoji}</span></strong>
                      <i aria-hidden="true">←</i>
                    </div>
                  </div>
                </div>

                <div className="handshake-packet packet-outbound packet-final">
                  <div className="packet-box">
                    <div className="packet-cube-sheen" aria-hidden="true" />
                    <div className="packet-content">
                      <span>{ui.ack}</span>
                      <strong>{ui.followUp} <span className="packet-emoji">{ui.rocketEmoji}</span></strong>
                      <i aria-hidden="true">→</i>
                    </div>
                  </div>
                </div>
              </div>

              <div className="handshake-endpoint handshake-hari">
                <span className="handshake-avatar">{ui.initials}</span>
                <small>{ui.ownerSide}</small>
                <strong>{ui.reply}<br />{ui.replyAccent} <span className="endpoint-emoji">{ui.sparkEmoji}</span></strong>
                <p>{ui.approach}</p>
              </div>
            </div>

            <p className="contact-signal-note"><span aria-hidden="true">↳</span> {ui.note}</p>
          </aside>
        </div>

        {/* Clean Modern Bottom Bar */}
        <div className="footer-bottom">
          <Logo />

          <div className="footer-links">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="footer-link-item"
            >
              <Github size={15} />
              <span>{ui.github}</span>
              <ArrowUpRight size={12} className="link-ext" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="footer-link-item"
            >
              <Linkedin size={15} />
              <span>{ui.linkedin}</span>
              <ArrowUpRight size={12} className="link-ext" />
            </a>
          </div>

          <div className="footer-bottom-end">
            <small>© {new Date().getFullYear()} {profile.name}</small>
          </div>
        </div>
      </div>
    </footer>
  )
}
