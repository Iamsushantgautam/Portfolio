import { useRef } from 'react'
import { motion as Motion, useScroll, useTransform } from 'framer-motion'
import { Github, Chrome, Zap, Database, BarChart3, ShieldCheck, Pin, Layers, FolderOpen } from 'lucide-react'
import '../styles/ProjectsList.css'
import portfolioData from '../../../data/portfolio.json'
import extensionMockup from '../../../assets/utility-tools/witcraper.png'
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
  const headerRef = useRef(null)
  const contentRef = useRef(null)
  const activeTools = utilityTools.filter((tool) => tool && tool.active !== false && tool.status !== 'off')

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  const { scrollYProgress: contentScroll } = useScroll({
    target: contentRef,
    offset: ["0 1.2", "0.8 1"]
  })

  // Large background text movement
  const xLeft = useTransform(scrollYProgress, [0, 1], [-200, 200])

  // Content animations
  const textX = useTransform(contentScroll, [0, 1], [-80, 0])
  const imageY = useTransform(contentScroll, [0, 1], [150, 0])

  // Header animations
  const { scrollYProgress: headerScroll } = useScroll({
    target: headerRef,
    offset: ["0 1.2", "1 1"]
  })
  const headerY = useTransform(headerScroll, [0, 1], [30, 0])
  const headerOpacity = useTransform(headerScroll, [0, 1], [0, 1])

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
          ref={headerRef}
          className="plist-section-header"
          style={{ y: headerY, opacity: headerOpacity }}
        >
          <span className="plist-eyebrow">Productivity Toolkit</span>
          <h1 className="plist-section-title">Utility <span className="plist-title-accent">Tools</span></h1>
        </Motion.div>

        <div ref={contentRef}>
          {activeTools.map((tool, index) => (
            <Motion.div
              key={tool.title}
              className={`plist-item ${index % 2 === 1 ? 'reverse' : ''}`}
            >
              <Motion.div className="plist-item-bg-decor">
                {tool.number}
              </Motion.div>

              <Motion.div className="plist-content" style={{ x: textX }}>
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
              </Motion.div>

              <div className="plist-image-wrap">
                <Motion.div className="plist-img-frame" style={{ y: imageY }}>
                  <img
                    src={imgMap[tool.img] || tool.img}
                    alt={tool.title}
                    style={{ width: '100%', height: 'auto', display: 'block' }}
                  />
                </Motion.div>
              </div>
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default UtilityToolsSection
