import { useState, useRef } from 'react'
import { motion as Motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { Globe, Lock, Copy, Check } from 'lucide-react'
import '../styles/ProjectsList.css'
import portfolioData from '../../../data/portfolio.json'

import storeTaansh from '../../../assets/shopify-store/store1-full.webp'
import storeWelthCo from '../../../assets/shopify-store/store2-full.webp'
import storeSkinora from '../../../assets/shopify-store/store3-full.webp'
import storeZynr from '../../../assets/shopify-store/store4-full.webp'

const imgMap = {
  '/assets/shopify-store/store1-full.png': storeTaansh,
  '/assets/shopify-store/store2-full.png': storeWelthCo,
  '/assets/shopify-store/store3-full.png': storeSkinora,
  '/assets/shopify-store/store4-full.png': storeZynr,
}

function ProjectItem({ project, index }) {
  const isEven = index % 2 !== 0
  const [copied, setCopied] = useState(false)

  const handleCopyPw = () => {
    if (project.password) {
      navigator.clipboard.writeText(project.password)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <Motion.div
      className={`plist-item ${isEven ? 'reverse' : ''}`}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Individual Project Background Decoration */}
      <div className="plist-item-bg-decor">
        {project.number}
      </div>

      <div className="plist-content">
        <div className="plist-number-wrap">
          <span>{project.number}</span>
        </div>
        <h2 className="plist-category">{project.category}</h2>
        <h3 className="plist-subtitle">{project.subtitle}</h3>
        <p className="plist-description">
          {project.description}
        </p>

        {project.password && (
          <button type="button" className="plist-pw-copy-btn" onClick={handleCopyPw}>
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
      </div>

      <div className="plist-image-wrap">
        <div className="plist-img-frame shopify-store-frame">
          <div className="store-img-scroll-container">
            <img
              src={imgMap[project.img] || project.img}
              alt={project.subtitle}
              className="plist-img full-height-img"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </Motion.div>
  )
}

function ShopifyProjects() {
  const containerRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.25,
  })

  // Large background text movement
  const xRight = useTransform(smoothProgress, [0, 1], [100, -100])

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
          className="plist-section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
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
