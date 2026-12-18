import { motion as Motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap, BookOpen, School } from 'lucide-react'
import '../styles/EducationSection.css'
import eduimg from '../../../assets/mypic3.webp'
import portfolioData from '../../../data/portfolio.json'

const iconMap = {
  GraduationCap,
  BookOpen,
  School,
}

function EducationItem({ item, index }) {
  const IconComponent = iconMap[item.icon] || School

  return (
    <Motion.div
      className="ed-tl-item"
      initial={{ opacity: 0, x: 32 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.08, 0.24), ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Icon circle on the line */}
      <div className="ed-tl-icon-col">
        <div className="ed-tl-icon-circle">
          <IconComponent size={26} strokeWidth={2} />
        </div>
        {/* Connector line drawn via CSS ::after on the column */}
      </div>

      {/* Card */}
      <div className="ed-tl-card">
        <div className="ed-tl-card-top">
          <div className="ed-tl-card-left">
            <h3 className="ed-tl-type">{item.type}</h3>
            <p className="ed-tl-spec">{item.specialization}</p>
            <p className="ed-tl-inst">{item.institution}</p>
          </div>
          <div className="ed-tl-card-right">
            <span className="ed-tl-badge">{item.period}</span>
            {item.grade && <span className="ed-tl-grade-badge">{item.grade}</span>}
          </div>
        </div>
      </div>
    </Motion.div>
  )
}

function EducationSection() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.25 })
  const bgTextX = useTransform(smoothProgress, [0, 1], [-100, 100])
  const imgScrollY = useTransform(smoothProgress, [0, 1], [40, -40])

  return (
    <section className="ed-section" ref={containerRef}>
      {/* Giant Background Text */}
      <div className="ed-bg-text-container">
        <Motion.span className="ed-bg-text" style={{ x: bgTextX }}>
          EDUCATION // ACADEMICS // LEARNING // COMPUTER SCIENCE // BN CET LUCKNOW //
        </Motion.span>
      </div>

      <div className="ed-container">
        <div className="ed-split">
          {/* LEFT: Timeline */}
          <div className="ed-cards-col">
            {/* Header */}
            <div className="ed-header">
              <span className="ed-eyebrow">Intellectual Roots</span>
              <h2 className="ed-title">My <span className="ed-title-accent">Education</span></h2>
              <p className="ed-subtitle">A journey of learning, growth and achievement</p>
            </div>

            <div className="ed-timeline">
              {(portfolioData.education || []).map((item, index) => (
                <EducationItem key={index} item={item} index={index} />
              ))}
            </div>
          </div>

          {/* RIGHT: Sticky Image */}
          <div className="ed-image-col">
            <Motion.div
              className="ed-image-wrapper"
              viewport={{ once: true, amount: 0.2 }}
              initial={{ y: 36, scale: 0.92, opacity: 0 }}
              whileInView={{ y: 0, scale: 1, opacity: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <Motion.img
                src={eduimg}
                alt="Sushant Gautam"
                className="ed-image"
                style={{ y: imgScrollY }}
                loading="lazy"
                decoding="async"
              />
            </Motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default EducationSection
