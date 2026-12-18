import { motion as Motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'
import myImg from '../../../assets/me3.svg'
import '../styles/AboutSection.css'

import portfolioData from '../../../data/portfolio.json'

// Lightweight one-shot viewport reveal (avoids continuous per-frame scroll listeners)
function ScrollReveal({ children, className, direction = 'up' }) {
  const initialY = direction === 'up' ? 28 : direction === 'down' ? -28 : 0
  const initialX = direction === 'left' ? -28 : direction === 'right' ? 28 : 0

  return (
    <Motion.div
      className={className}
      initial={{ opacity: 0, x: initialX, y: initialY }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Motion.div>
  )
}

function AboutSection() {
  const containerRef = useRef(null)
  const about = portfolioData.about || {}

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.25 })

  // Large background text movement
  const xLeft = useTransform(smoothProgress, [0, 1], [-100, 100])

  return (
    <section className="about-section" ref={containerRef}>
      {/* Giant Background Text */}
      <div className="about-bg-text-container">
        <Motion.span className="about-bg-text" style={{ x: xLeft }}>
          ABOUT SUSHANT GAUTAM // FULL STACK DEVELOPER // SHOPIFY EXPERT // PROBLEM SOLVER //
        </Motion.span>
      </div>
      <div className="about-container">

        {/* Left Column - Image */}
        <Motion.div
          className="about-left"
          initial={{ y: 40, opacity: 0, scale: 0.95 }}
          whileInView={{ y: 0, opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="about-img-wrapper">
            <img src={myImg} alt="About Me" className="about-img" loading="lazy" decoding="async" />
            <ScrollReveal direction="up" className="about-img-quote script-font">
              Every codebase tells a story,<br />let&apos;s build yours.
            </ScrollReveal>
          </div>
        </Motion.div>

        {/* Right Column - Text */}
        <div className="about-right">

          <ScrollReveal direction="left">
            <h2 className="about-heading">
              About<span className="about-heading-script script-font">Me</span>
            </h2>
          </ScrollReveal>

          <div className="about-grid">
            {about.background && (
              <ScrollReveal className="about-block about-block-background" direction="up">
                <h3 className="about-label">BACKGROUND</h3>
                <p className="about-text">
                  {about.background}
                </p>
              </ScrollReveal>
            )}

            {about.experience && (
              <ScrollReveal className="about-block" direction="up">
                <h3 className="about-label">EXPERIENCE</h3>
                <p className="about-text">
                  {about.experience}
                </p>
              </ScrollReveal>
            )}

            {about.specialties && about.specialties.length > 0 && (
              <ScrollReveal className="about-block" direction="up">
                <h3 className="about-label">SPECIALTIES</h3>
                <ul className="about-specialties-list">
                  {about.specialties.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </ScrollReveal>
            )}

            {/* Decorative Squiggle */}
            <ScrollReveal className="about-decorative-squiggle" direction="up">
              <svg width="150" height="80" viewBox="0 0 150 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2.5 13.5C2.5 13.5 6.5 63 29.5 73.5C52.5 84 64.5 48.5 88 47C111.5 45.5 120 73.5 147.5 71" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M7.5 2L1.5 10L14 11" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  )
}

export default AboutSection
