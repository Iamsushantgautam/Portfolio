import { motion as Motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'
import '../styles/SkillsSection.css'
import portfolioData from '../../../data/portfolio.json'

import {
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiShopify,
  SiCanva,
  SiGit,
  SiGithub,
  SiPython,
  SiMysql,
  SiOpenai,
  SiBootstrap,
  SiLeetcode,
  SiPostgresql,
  SiLinux,
  SiCplusplus,
  SiHtml5,
  SiCss,
  SiJsonwebtokens,
  SiAuth0,
  SiPostman,
  SiGmail,
  SiResend,
} from 'react-icons/si'
import { MailCheck } from 'lucide-react'
import jsIcon from '../../../assets/icons/javascript.svg'
import reactIcon from '../../../assets/icons/react.svg'
import nodeIcon from '../../../assets/icons/nodejs.svg'

const iconMap = {
  jsIcon: <img src={jsIcon} alt="JavaScript" className="custom-skill-icon" loading="lazy" decoding="async" />,
  reactIcon: <img src={reactIcon} alt="React" className="custom-skill-icon" loading="lazy" decoding="async" />,
  nodeIcon: <img src={nodeIcon} alt="Node.js" className="custom-skill-icon" loading="lazy" decoding="async" />,
  SiTailwindcss: <SiTailwindcss color="#06B6D4" />,
  SiExpress: <SiExpress color="#000000" />,
  SiPython: <SiPython color="#3776AB" />,
  SiMongodb: <SiMongodb color="#47A248" />,
  SiMysql: <SiMysql color="#4479A1" />,
  SiLeetcode: <SiLeetcode color="#FFA116" />,
  SiPostgresql: <SiPostgresql color="#4169E1" />,
  SiLinux: <SiLinux color="#000000" />,
  SiCplusplus: <SiCplusplus color="#00599C" />,
  SiShopify: <SiShopify color="#95BF47" />,
  SiGit: <SiGit color="#F05032" />,
  SiGithub: <SiGithub color="#000000" />,
  SiCanva: <SiCanva color="#00C4CC" />,
  SiOpenai: <SiOpenai color="#000000" />,
  SiBootstrap: <SiBootstrap color="#7952B3" />,
  SiHtml5: <SiHtml5 color="#E34F26" />,
  SiCss: <SiCss color="#1572B6" />,
  SiJsonwebtokens: <SiJsonwebtokens color="#000000" />,
  SiAuth0: <SiAuth0 color="#EB5424" />,
  SiPostman: <SiPostman color="#FF6C37" />,
  SiGmail: <SiGmail color="#EA4335" />,
  SiResend: <SiResend color="#000000" />,
  MailCheck: <MailCheck color="#EA4335" strokeWidth={2.2} />
}

function SkillRow({ item }) {
  return (
    <Motion.div
      className="skills-row"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Giant Left Column Title */}
      <div className="skills-category-col">
        <h3 className="skills-category-title">{item.category}</h3>
      </div>

      {/* Right Column Interactive Skill Pills */}
      <div className="skills-tools-col">
        {item.tools.map((tool) => (
          <div key={tool.name} className="skill-tag">
            <span className="skill-icon">{iconMap[tool.icon] || <SiShopify color="#95BF47" />}</span>
            <span className="skill-name">{tool.name}</span>
          </div>
        ))}
      </div>
    </Motion.div>
  )
}

function SkillsSection() {
  const containerRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.25 })

  // Background Text Horizontal Movement (from right to left)
  const xMove = useTransform(smoothProgress, [0, 1], [100, -200])

  return (
    <section className="skills-section" ref={containerRef}>
      {/* Giant Background Text Animation */}
      <div className="skills-bg-text-container">
        <Motion.span className="skills-bg-text" style={{ x: xMove }}>
          KNOWLEDGE // EXPERIENCE // CAPABILITIES // TOOLKIT // EXPERTISE // POWERED BY AI //
        </Motion.span>
      </div>

      <div className="skills-container">

        {/* Top Eyebrow Tag */}
        <Motion.div
          className="skills-header-label"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          My Stack
        </Motion.div>

        {/* Clean Editorial Table Layout explicitly tied to Hardware Scroll */}
        <div className="skills-table">
          {(portfolioData.skills || []).map((item, rowIndex) => (
            <SkillRow key={item.category || rowIndex} item={item} />
          ))}
        </div>

      </div>
    </section>
  )
}

export default SkillsSection
