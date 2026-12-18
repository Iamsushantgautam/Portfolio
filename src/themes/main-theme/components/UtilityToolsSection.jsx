import { useRef } from 'react'
import { motion as Motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { Github, Chrome, Zap, Database, BarChart3, ShieldCheck, Pin, Layers, FolderOpen } from 'lucide-react'
import '../styles/ProjectsList.css'
import portfolioData from '../../../data/portfolio.json'
import extensionMockup from '../../../assets/utility-tools/witcraper.webp'
import witpinMockup from '../../../assets/utility-tools/witpin.webp'

const utilityTools = Array.isArray(portfolioData.utilityTools)
  ? portfolioData.utilityTools
  : portfolioData.utilityTools
    ? [portfolioData.utilityTools]
    : []

const iconMap = {
  Zap,
  Database,
  BarChart3,
  ShieldCheck,
  Pin,
  Layers,
  FolderOpen,
}

const imgMap = {
  '/assets/utility-tools/witcraper.png': extensionMockup,
  '/assets/utility-tools/witpin.webp': witpinMockup,
}

function UtilityToolsSection() {
  const sectionRef = useRef(null)
  const activeTools = utilityTools.filter((tool) => tool && tool.active !== false && tool.status !== 'off')

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.25 })

  // Large background text movement
  const xLeft = useTransform(smoothProgress, [0, 1], [-180, 180])

  return (
    <section className="projects-list-section chrome-section" ref={sectionRef}>
      {/* Giant Background Text */}
      <div className="plist-bg-text-container">
        <Motion.span className="plist-bg-text" style={{ x: xLeft }}>
          UTILITY TOOLS // BROWSER UTILS // DATA SCRAPER // AUTOMATION // MANIFEST V3 // TOOLING //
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
          <span className="plist-eyebrow">Productivity Toolkit</span>
          <h1 className="plist-section-title">Utility <span className="plist-title-accent">Tools</span></h1>
        </Motion.div>

        <div>
          {activeTools.map((tool, index) => (
            <Motion.div
              key={tool.title}
              className={`plist-item ${index % 2 === 1 ? 'reverse' : ''}`}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="plist-item-bg-decor">
                {tool.number}
              </div>

              <div className="plist-content">
                <div className="plist-number-wrap">
                  <span>{tool.number}</span>
                </div>
                <h2 className="plist-category">{tool.category}</h2>
                <div className="plist-subtitle-row">
                  <h3 className="plist-subtitle">{tool.title}</h3>
                </div>
                <ul className="plist-points">
                  {(tool.points || []).map((point, i) => (
                    <li key={i} className="plist-point">{point}</li>
                  ))}
                </ul>

                <div className="chrome-feature-grid">
                  {(tool.features || []).map((feature, i) => {
                    const IconComponent = iconMap[feature.icon] || Zap
                    return (
                      <div key={i} className="chrome-feature-item">
                        <IconComponent size={18} />
                        <span>{feature.label}</span>
                      </div>
                    )
                  })}
                </div>

                <div className="plist-btn-group">
                  {tool.github && (
                    <a href={tool.github} target="_blank" rel="noreferrer" className="plist-btn github">
                      <Github size={18} /> View Code
                    </a>
                  )}
                  {tool.live && (
                    <a href={tool.live} target="_blank" rel="noreferrer" className="plist-btn live">
                      <Chrome size={18} /> Preview
                    </a>
                  )}
                </div>
              </div>

              <div className="plist-image-wrap">
                <div className="plist-img-frame">
                  <img
                    src={imgMap[tool.img] || tool.img}
                    alt={tool.title}
                    loading="lazy"
                    decoding="async"
                    style={{ width: '100%', height: 'auto', display: 'block' }}
                  />
                </div>
              </div>
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default UtilityToolsSection
