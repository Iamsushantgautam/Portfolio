import { motion as Motion, useScroll, useTransform, useSpring, useMotionValue, useMotionValueEvent, AnimatePresence } from 'framer-motion'
import { useRef, useState, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, X, CheckCircle2 } from 'lucide-react'
import expImg from '../../../assets/exp.webp'
import myPic3 from '../../../assets/mypic3.webp'
import '../styles/ExperienceSection.css'
import portfolioData from '../../../data/portfolio.json'

const CARD_THEMES = ['theme-pink', 'theme-cyan', 'theme-white']

function ExperienceCard({ exp, cardTheme, onOpenModal }) {
  return (
    <div className="exp-card-wrapper">
      <article className={`exp-card ${cardTheme}`}>
        {/* Dynamic Background Number for each card */}
        <div className="exp-card-number-bg" aria-hidden="true">
          {exp.number}
        </div>

        <div className="exp-main">
          <div className="exp-top">
            <h3 className="exp-role">{exp.title}</h3>
            <span className="exp-period">{exp.period}</span>
          </div>
          <div className="exp-company-wrapper">
            <span className="exp-company">{exp.company}</span>
          </div>
          <p className="exp-desc">{exp.description}</p>
        </div>

        <button
          type="button"
          onClick={() => onOpenModal(exp)}
          className="exp-more"
        >
          View Summary <ArrowUpRight size={18} strokeWidth={3} />
        </button>
      </article>
    </div>
  )
}

function ExperienceSection() {
  const sectionRef = useRef(null)
  const rightColRef = useRef(null)
  const trackRef = useRef(null)

  const [selectedExp, setSelectedExp] = useState(null)
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 1024px)').matches : false
  )
  const [activeIndex, setActiveIndex] = useState(0)
  const maxScrollX = useMotionValue(0)

  const experiences = portfolioData.experiences || []

  // Sync breakpoint with CSS @media (max-width: 1024px)
  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 1024px)')
    const updateMobile = (e) => setIsMobile(e.matches)

    mediaQuery.addEventListener('change', updateMobile)
    return () => mediaQuery.removeEventListener('change', updateMobile)
  }, [])

  // Measure exact horizontal scroll travel dynamically for any number of cards & viewport sizes
  const measureTrack = useCallback(() => {
    if (!rightColRef.current || !trackRef.current || isMobile) {
      maxScrollX.set(0)
      return
    }
    const trackWidth = trackRef.current.scrollWidth
    const viewportWidth = rightColRef.current.clientWidth
    const computedStyle = window.getComputedStyle(rightColRef.current)
    const paddingLeft = parseFloat(computedStyle.paddingLeft) || 0
    const availableViewport = Math.max(0, viewportWidth - paddingLeft)
    const cardWrappers = trackRef.current.querySelectorAll('.exp-card-wrapper')
    const lastWrapper = cardWrappers[cardWrappers.length - 1]
    const lastWrapperWidth = lastWrapper ? lastWrapper.offsetWidth : availableViewport

    // Stop cleanly so the final card sits centered in the right column viewport
    const endCenterOffset = Math.max(0, (availableViewport - lastWrapperWidth) / 2)
    const distance = Math.max(0, trackWidth - availableViewport - endCenterOffset)
    maxScrollX.set(distance)
  }, [isMobile, maxScrollX])

  useEffect(() => {
    if (!rightColRef.current || !trackRef.current) return

    const observer = new ResizeObserver(measureTrack)
    observer.observe(rightColRef.current)
    observer.observe(trackRef.current)
    window.addEventListener('resize', measureTrack)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measureTrack)
    }
  }, [measureTrack, experiences.length])

  // Close modal on Escape & lock background scroll cleanly
  useEffect(() => {
    if (!selectedExp) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedExp(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedExp])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end']
  })

  // Spring-smoothed progress eliminates wheel/trackpad micro-jitter
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    mass: 0.25,
    restDelta: 0.0005
  })

  // Hold briefly at start/end so the first and last cards feel intentional
  const trackProgress = useTransform(smoothProgress, [0.06, 0.94], [0, 1], { clamp: true })
  const xTransform = useTransform([trackProgress, maxScrollX], ([progress, max]) => -progress * max)

  // Synchronized background typography & subtle portrait parallax
  const bgTextX = useTransform(smoothProgress, [0, 1], [140, -160])
  const portraitY = useTransform(smoothProgress, [0, 1], [14, -14])

  // Keep activeIndex synced on desktop for the progress indicator
  useMotionValueEvent(trackProgress, 'change', (latest) => {
    if (isMobile || experiences.length <= 1) return
    const idx = Math.min(
      Math.max(Math.round(latest * (experiences.length - 1)), 0),
      experiences.length - 1
    )
    setActiveIndex((prev) => (prev !== idx ? idx : prev))
  })

  const desktopSectionHeight = `calc(100vh + ${Math.max(experiences.length - 1, 1) * 95}vh)`
  const formattedActive = String(activeIndex + 1).padStart(2, '0')
  const formattedTotal = String(Math.max(experiences.length, 1)).padStart(2, '0')

  const modalNode = (
    <AnimatePresence>
      {selectedExp && (
        <Motion.div
          className="exp-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={() => setSelectedExp(null)}
        >
          <Motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="exp-modal-heading"
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="exp-modal"
          >
            <div className="exp-modal-header">
              <div className="exp-modal-meta">
                <span id="exp-modal-heading" className="exp-modal-title">Summary</span>
                <h4 className="exp-modal-role">{selectedExp.title}</h4>
                <div className="exp-modal-company-row">
                  <span>{selectedExp.company}</span>
                  <span>•</span>
                  <span>{selectedExp.period}</span>
                </div>
              </div>
              <button
                type="button"
                className="exp-modal-close"
                onClick={() => setSelectedExp(null)}
                aria-label="Close summary modal"
              >
                <X size={24} />
              </button>
            </div>
            <div className="exp-modal-content" data-lenis-prevent>
              <ul className="exp-modal-list">
                {(selectedExp.summary || []).map((item, i) => (
                  <Motion.li
                    key={i}
                    className="exp-modal-item"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: Math.min(i * 0.035, 0.35), duration: 0.25 }}
                  >
                    <span className="exp-modal-icon" aria-hidden="true">
                      <CheckCircle2 size={20} strokeWidth={2} />
                    </span>
                    <p>{item.trim()}</p>
                  </Motion.li>
                ))}
              </ul>
            </div>
          </Motion.div>
        </Motion.div>
      )}
    </AnimatePresence>
  )

  return (
    <section
      className="exp-section"
      ref={sectionRef}
      style={!isMobile ? { '--exp-section-height': desktopSectionHeight } : undefined}
    >
      {/* Giant Background Text */}
      <div className="exp-bg-text-container" aria-hidden="true">
        <Motion.span
          className="exp-bg-text"
          style={{ x: bgTextX }}
        >
          EXPERIENCE // JOURNEY // PROFESSIONAL // CAREER // GROWTH //
        </Motion.span>
      </div>

      <div className="exp-sticky-wrapper">
        <div className="exp-header-sticky">
          <span className="exp-eyebrow">Professional Journey</span>
          <h2 className="exp-title">Work <span className="exp-title-accent">Experience</span></h2>
        </div>

        {/* Split Layout Container */}
        <div className="exp-split-container">

          {/* Left Column: Portrait Image (Sticky & Solid Layer) */}
          <div className="exp-left-col">
            <Motion.img
              src={isMobile ? myPic3 : expImg}
              alt="Sushant Gautam"
              className="exp-intro-img"
              style={isMobile ? undefined : { y: portraitY }}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              loading="lazy"
              decoding="async"
            />
          </div>

          {/* Right Column: Sliding Cards Viewport */}
          <div
            className="exp-right-col"
            ref={rightColRef}
            data-lenis-prevent={isMobile ? '' : undefined}
          >
            <Motion.div
              ref={trackRef}
              className="exp-track"
              style={isMobile ? undefined : { x: xTransform }}
            >
              {experiences.map((exp, index) => (
                <ExperienceCard
                  key={`${exp.number || index}-${exp.title}`}
                  exp={exp}
                  cardTheme={CARD_THEMES[index % CARD_THEMES.length]}
                  onOpenModal={setSelectedExp}
                />
              ))}
            </Motion.div>
          </div>

        </div>

        {/* Desktop Scroll Progress Indicator */}
        {!isMobile && experiences.length > 1 && (
          <div className="exp-progress-container">
            <div className="exp-progress-header">
              <span className="exp-progress-label">SCROLL TO EXPLORE TIMELINE</span>
              <span className="exp-progress-count">{formattedActive} / {formattedTotal}</span>
            </div>
            <div className="exp-progress-bar-track">
              <Motion.div
                className="exp-progress-bar-fill"
                style={{ scaleX: trackProgress }}
              />
            </div>
          </div>
        )}

      </div>

      {typeof document !== 'undefined' ? createPortal(modalNode, document.body) : modalNode}
    </section>
  )
}

export default ExperienceSection