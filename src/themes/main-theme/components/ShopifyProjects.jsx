import { useState, useRef, useEffect } from 'react'
import { motion as Motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, Github, Globe, Lock, Copy, Check } from 'lucide-react'
import '../styles/ProjectsList.css'
import portfolioData from '../../../data/portfolio.json'

import storeTaansh from '../../../assets/shopify-store/store1-full.png'
import storeWelthCo from '../../../assets/shopify-store/store2-full.png'
import storeSkinora from '../../../assets/shopify-store/store3-full.png'
import storeZynr from '../../../assets/shopify-store/store4-full.png'

const imgMap = {
  '/assets/shopify-store/store1-full.png': storeTaansh,
  '/assets/shopify-store/store2-full.png': storeWelthCo,
  '/assets/shopify-store/store3-full.png': storeSkinora,
  '/assets/shopify-store/store4-full.png': storeZynr,
}

function ProjectItem({ project, index }) {
  const isEven = index % 2 !== 0
  const itemRef = useRef(null)
  const [copied, setCopied] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const { scrollYProgress } = useScroll({
    target: itemRef,
    offset: ["0 1.1", "0.8 1"]
  })
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  // Animation values - neutralized as requested (no blur/color effects)
  const opacity = 1 // Always fully visible
  const textX = useTransform(smoothProgress, [0, 1], [isMobile ? 0 : (isEven ? 80 : -80), 0])
  const imageScale = 1 // Constant scale
  const imageRotate = 0 // No rotation

  const imageY = useTransform(smoothProgress, [0, 1], [150, 0]) // Coming from bottom to top

  // Background number parallax
  const bgNumberY = useTransform(smoothProgress, [0, 1], [isMobile ? 50 : 100, isMobile ? -50 : -100])

  // Synchronized object-position scroll for mobile
  const imageObjectPos = useTransform(smoothProgress, [0, 1], ["0% 0%", "0% 100%"])

  const handleCopyPw = () => {
    if (project.password) {
      navigator.clipboard.writeText(project.password)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <Motion.div
      ref={itemRef}
      className={`plist-item ${isEven ? 'reverse' : ''}`}
      style={{ opacity }}
    >
      {/* Individual Project Background Decoration */}
      <Motion.div
        className="plist-item-bg-decor"
        style={{ y: bgNumberY }}
      >
        {project.number}
      </Motion.div>

      <Motion.div className="plist-content" style={{ x: textX }}>
        <div className="plist-number-wrap">
          <span>{project.number}</span>
        </div>
        <h2 className="plist-category">{project.category}</h2>
        <h3 className="plist-subtitle">{project.subtitle}</h3>
        <p className="plist-description">
          {project.description}
        </p>

        {project.password && (
          <button className="plist-pw-copy-btn" onClick={handleCopyPw}>
            <Lock size={14} strokeWidth={3} />
            <span>Password: {project.password}</span>
            {copied ? <Check size={14} strokeWidth={3} color="#4ade80" /> : <Copy size={14} strokeWidth={3} />}
          </button>
        )}


        <div className="plist-btn-group">
          <a href={project.live} target="_blank" rel="noreferrer" className="plist-btn live">
            <Globe size={18} /> Preview
          </a>
        </div>
      </Motion.div>

      <div className="plist-image-wrap">
        <Motion.div
          className="plist-img-frame shopify-store-frame"
          style={{ scale: imageScale, rotate: imageRotate, y: imageY }}
        >
          <div className="store-img-scroll-container">
            <Motion.img
              src={imgMap[project.img] || project.img}
              alt={project.subtitle}
              className="plist-img full-height-img"
              style={{ objectPosition: isMobile ? imageObjectPos : 'top' }}
              loading="lazy"
            />
          </div>
        </Motion.div>
      </div>
    </Motion.div>
  )
}

function ShopifyProjects() {
  const shopifyHeaderRef = useRef(null)
  const containerRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  // Large background text movement
  const xRight = useTransform(smoothProgress, [0, 1], [100, -100])

  const { scrollYProgress: shopifyScroll } = useScroll({
    target: shopifyHeaderRef,
    offset: ["0 1.2", "1 1"]
  })
  const smoothHeaderProgress = useSpring(shopifyScroll, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  const shopifyY = useTransform(smoothHeaderProgress, [0, 1], [0, 0])
  const shopifyOpacity = useTransform(smoothHeaderProgress, [0, 1], [0, 1])

  return (
    <section className="projects-list-section shopify-section" ref={containerRef}>
      {/* Giant Background Text */}
      <div className="plist-bg-text-container">
        <Motion.span className="plist-bg-text" style={{ x: xRight }}>
          SHOPIFY PLUS // LIQUID // HEADLESS E-COMMERCE // STORES // UI // CUSTOM THEMES //
        </Motion.span>
      </div>

      <div className="plist-container">
        <Motion.div
          ref={shopifyHeaderRef}
          className="plist-section-header"
          style={{ y: shopifyY, opacity: shopifyOpacity }}
        >
          <span className="plist-eyebrow">E-Commerce Ecosystems</span>
          <h1 className="plist-section-title">Shopify <span className="plist-title-accent">Stores</span></h1>
        </Motion.div>

        {(portfolioData.shopifyProjects || [])
          .filter(p => p && p.active !== false && p.status !== 'off' && p.status !== 'false')
          .map((project, idx) => (
            <ProjectItem key={project.number || idx} project={project} index={idx} />
          ))}

      </div>
    </section>
  )
}

export default ShopifyProjects
