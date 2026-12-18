import { motion as Motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Github, Globe } from 'lucide-react'
import '../styles/ProjectsList.css'
import portfolioData from '../../../data/portfolio.json'

import witcetImg from '../../../assets/Projects/witcet.webp'
import expenseTrackerImg from '../../../assets/Projects/portfolio3-full.webp'
import wittoolImg from '../../../assets/Projects/wittool.webp'
import skillnearImg from '../../../assets/Projects/D-Home.webp'
import pawpertioImg from '../../../assets/Projects/pawpertio.webp'

const imgMap = {
  '/assets/Projects/witcet.png': witcetImg,
  '/assets/Projects/portfolio3-full.png': expenseTrackerImg,
  '/assets/Projects/wittool.webp': wittoolImg,
  '/assets/Projects/D-Home.png': skillnearImg,
  '/assets/Projects/pawpertio.png': pawpertioImg,
}

function ProjectItem({ project, index }) {
  const isEven = index % 2 !== 0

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
        <div className="plist-subtitle-row">
          <h3 className="plist-subtitle">{project.subtitle}</h3>
        </div>
        <p className="plist-description">
          {project.description}
        </p>
        <div className="plist-tech">
          <strong>Tools used:</strong> {project.tech}
        </div>
        {(project.live || project.github) && (
          <div className="plist-btn-group">
            {project.live && (
              <a href={project.live} target="_blank" rel="noreferrer" className="plist-btn live">
                <Globe size={18} /> Preview
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer" className="plist-btn github">
                <Github size={18} /> Github Code
              </a>
            )}
          </div>
        )}
      </div>

      <div className="plist-image-wrap">
        <div className="plist-browser-mockup">
          {/* Browser Top Bar */}
          <div className="plist-browser-bar">
            <div className="plist-browser-dots">
              <span className="dot red" />
              <span className="dot yellow" />
              <span className="dot green" />
            </div>
            <div className="plist-browser-url">
              <span>{(project.live || '').replace('https://', '')}</span>
            </div>
          </div>
          {/* Screenshot */}
          <div className="plist-browser-screen">
            <img
              src={imgMap[project.img] || project.img}
              alt={project.subtitle}
              className="plist-img"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </Motion.div>
  )
}

function ProjectsSection() {
  const containerRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.25 })

  // Large background text movement
  const xLeft = useTransform(smoothProgress, [0, 1], [-100, 100])

  return (
    <section className="projects-list-section mern-section" ref={containerRef}>
      {/* Giant Background Text */}
      <div className="plist-bg-text-container">
        <Motion.span className="plist-bg-text" style={{ x: xLeft }}>
          MERN STACK DEVELOPMENT // FULL STACK // REACT // NODE // MONGO // EXPRESS //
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
          <span className="plist-eyebrow">Full-Stack Development</span>
          <h1 className="plist-section-title"> <span className="plist-title-accent">Projects</span></h1>
        </Motion.div>

        {(portfolioData.projects || portfolioData.mernProjects || [])
          .filter(p => p && p.active !== false && p.status !== 'off' && p.status !== 'false')
          .map((project, idx) => (
            <ProjectItem key={project.number || idx} project={project} index={idx} />
          ))}
      </div>
    </section>
  )
}

export default ProjectsSection
