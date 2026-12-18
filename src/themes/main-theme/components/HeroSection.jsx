import { motion as Motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { SiMongodb, SiExpress, SiReact, SiNodedotjs, SiShopify, SiCanva } from 'react-icons/si'
import meNoBg from '../../../assets/me3.svg'
import '../styles/HeroSection.css'

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
}

const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 1.2, ease: 'easeOut' },
  },
}

const HeartIcon = ({ className, style }) => (
  <svg className={className} style={style} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <Motion.path
      d="M16 28s-14-8.5-14-17A8 8 0 0116 6.7 8 8 0 0130 11c0 8.5-14 17-14 17z"
      stroke="var(--accent)"
      strokeWidth="2.5"
      strokeLinejoin="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
    />
  </svg>
)

function HeroSection() {
  const targetRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"]
  })

  const yText = useTransform(scrollYProgress, [0, 1], [0, 100])
  const yImg = useTransform(scrollYProgress, [0, 1], [0, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const outlineX = useTransform(scrollYProgress, [0, 1], [0, -60])
  const outlineOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <Motion.section
      ref={targetRef}
      className="hero-wrapper"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      style={{ opacity }}
    >
      {/* Giant Background Text (SOLID - BEHIND IMAGE) */}
      <Motion.div className="hero-bg-text-container" style={{ y: yText }}>
        <Motion.h1 variants={fadeUp} className="huge-title">
          <span className="desktop-name">SUSHANT</span>
          <span className="mobile-name">SUSHANT<br />KUMAR<br />GAUTAM</span>
        </Motion.h1>
      </Motion.div>

      {/* Giant Outline Text (IN FRONT OF IMAGE - PARALLAX STROKE) */}
      <Motion.div
        className="hero-bg-text-container outline-layer"
        style={{
          y: yText,
          x: outlineX,
          opacity: outlineOpacity
        }}
      >
        <Motion.h1 variants={fadeUp} className="huge-title outline-only  ">
          <span className="desktop-name">SUSHANT</span>
          <span className="mobile-name">SUSHANT<br />KUMAR<br />GAUTAM</span>
        </Motion.h1>
      </Motion.div>

      {/* Decorative Heart Icons */}
      <Motion.div variants={fadeIn}>
        <HeartIcon className="abs-icon icon-1" />
      </Motion.div>
      <Motion.div variants={fadeIn}>
        <HeartIcon className="abs-icon icon-2" />
      </Motion.div>

      {/* Developer Image (MIDDLE LAYER) */}
      <Motion.div
        className="hero-image-layer"
        variants={fadeIn}
        style={{ y: yImg, x: "-50%" }}
      >
        <img
          src={meNoBg}
          alt="Shopify Developer"
          draggable="false"
          decoding="async"
          fetchPriority="high"
          onContextMenu={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
          style={{
            pointerEvents: 'none',
            userSelect: 'none',
            WebkitUserDrag: 'none'
          }}
        />
      </Motion.div>


      {/* Professional Intro Text */}
      <Motion.div
        className="hero-intro-text"
        variants={fadeIn}
      >
        <p className="intro-greeting">Full-Stack Developer</p>
        <div className="intro-chips">
          <span className="intro-chip chip-react">MERN</span>
          <span className="intro-chip chip-shopify">Shopify</span>
        </div>
        {/* <p className="intro-title">Computer Science &amp; Engineering Student</p> */}
      </Motion.div>

      {/* Floating Quote in Script Font */}
      <Motion.div
        className="foreground-quote script-font"
        variants={fadeIn}
      >
        Code is not just what you build,<br />it&apos;s how it makes you feel.
      </Motion.div>

      {/* Floating Tech Icons */}
      <Motion.div className="tech-icon floating-react" variants={fadeIn} style={{ '--rot': '12deg' }}>
        <SiReact color="#61DAFB" />
      </Motion.div>
      <Motion.div className="tech-icon floating-node" variants={fadeIn} style={{ '--rot': '-8deg' }}>
        <SiNodedotjs color="#339933" />
      </Motion.div>
      <Motion.div className="tech-icon floating-mongo" variants={fadeIn} style={{ '--rot': '5deg' }}>
        <SiMongodb color="#47A248" />
      </Motion.div>
      <Motion.div className="tech-icon floating-express" variants={fadeIn} style={{ '--rot': '-12deg' }}>
        <SiExpress color="#000000" />
      </Motion.div>
      <Motion.div className="tech-icon floating-shopify" variants={fadeIn} style={{ '--rot': '15deg' }}>
        <SiShopify color="#95BF47" />
      </Motion.div>
      <Motion.div className="tech-icon floating-canva" variants={fadeIn} style={{ '--rot': '-18deg' }}>
        <SiCanva color="#00C4CC" />
      </Motion.div>


      {/* Bottom Info Bar */}
      <Motion.div className="bottom-bar" variants={fadeUp}>
        <span>SUSHANT GAUTAM</span>
        <span>@web developer</span>
        <span>+91-6393958548</span>
        <span>iamsushantgautam@gmail.com</span>
      </Motion.div>
    </Motion.section>
  )
}

export default HeroSection
