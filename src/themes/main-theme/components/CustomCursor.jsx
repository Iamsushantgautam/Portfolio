import { useEffect, useState } from 'react'
import { motion as Motion, useSpring, useMotionValue } from 'framer-motion'
import '../styles/CustomCursor.css'

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], input, textarea, select, .ps-live-btn, .pill-button'

function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isFinePointer, setIsFinePointer] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(hover: hover) and (pointer: fine)').matches : false
  )

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  const springConfig = { damping: 28, stiffness: 320, mass: 0.3 }
  const cursorXSpring = useSpring(cursorX, springConfig)
  const cursorYSpring = useSpring(cursorY, springConfig)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const handleMediaChange = (e) => setIsFinePointer(e.matches)
    mediaQuery.addEventListener('change', handleMediaChange)
    return () => mediaQuery.removeEventListener('change', handleMediaChange)
  }, [])

  useEffect(() => {
    if (!isFinePointer) return

    const moveCursor = (e) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      setIsVisible(true)

      const target = e.target instanceof Element ? e.target.closest(INTERACTIVE_SELECTOR) : null
      setIsHovered(Boolean(target))
    }

    const hideCursor = () => {
      setIsVisible(false)
      setIsHovered(false)
    }

    window.addEventListener('mousemove', moveCursor, { passive: true })
    document.addEventListener('mouseleave', hideCursor)
    window.addEventListener('blur', hideCursor)

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      document.removeEventListener('mouseleave', hideCursor)
      window.removeEventListener('blur', hideCursor)
    }
  }, [isFinePointer, cursorX, cursorY])

  if (!isFinePointer || !isVisible) return null

  return (
    <Motion.div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 9999,
        pointerEvents: 'none',
        x: cursorXSpring,
        y: cursorYSpring,
      }}
    >
      <div className={`custom-cursor ${isHovered ? 'hovered' : ''}`}>
        <div className="cursor-dot" />
        <div className="cursor-ring" />
      </div>
    </Motion.div>
  )
}

export default CustomCursor
