import React, { lazy, Suspense, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'

import './styles/index.css'
import './styles/App.css'

// ─── Eager (above-the-fold, critical path) ────────────────────────────────────
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'

// ─── Lazy (below-the-fold, code-split for faster initial load) ────────────────
const AboutSection = lazy(() => import('./components/AboutSection'))
const EducationSection = lazy(() => import('./components/EducationSection'))
const ExperienceSection = lazy(() => import('./components/ExperienceSection'))
const SkillsSection = lazy(() => import('./components/SkillsSection'))
const Projects = lazy(() => import('./components/Projects'))
const ShopifyProjects = lazy(() => import('./components/ShopifyProjects'))
const UtilityToolsSection = lazy(() => import('./components/UtilityToolsSection'))
const ContactSection = lazy(() => import('./components/ContactSection'))
const FooterSection = lazy(() => import('./components/FooterSection'))

// ─── Skeleton fallback shown while lazy sections load ─────────────────────────
function SectionLoader({ minHeight = '240px' }) {
  return (
    <div
      style={{
        width: '100%',
        minHeight,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'transparent',
      }}
    >
      <div className="section-loader-spinner" />
    </div>
  )
}

// ─── Viewport-gated lazy mount so offscreen sections don't load/decode upfront ─
function LazySection({ children, minHeight = '60vh', rootMargin = '600px 0px' }) {
  const hostRef = useRef(null)
  const [shouldRender, setShouldRender] = useState(
    () => typeof IntersectionObserver === 'undefined'
  )

  useEffect(() => {
    if (shouldRender) return
    const el = hostRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldRender(true)
          observer.disconnect()
        }
      },
      { rootMargin }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [shouldRender, rootMargin])

  return (
    <div ref={hostRef} style={!shouldRender ? { minHeight } : undefined}>
      {shouldRender ? (
        <Suspense fallback={<SectionLoader minHeight={minHeight} />}>
          {children}
        </Suspense>
      ) : null}
    </div>
  )
}

export default function MainTheme() {
  useEffect(() => {
    document.body.classList.remove('dark-theme')

    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    const isTablet = isTouch && window.innerWidth >= 768

    // ── Device-adaptive Lenis config (native scroll events only) ──────
    const lenis = new Lenis({
      easing: (t) => 1 - Math.pow(1 - t, 3.5),
      anchors: true,
      duration: isMobile ? 0.8 : isTablet ? 0.95 : 1.15,
      smoothWheel: !isMobile,
      syncTouch: false,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.0,
      lerp: isMobile ? 0.12 : 0.1,
      infinite: false,
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      autoResize: true,
    })

    let rafId
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  return (
    <div className="main-theme-root">
      {/* ── Critical above-the-fold (eager) ─────────────────────── */}
      <CustomCursor />
      <Navbar />
      <HeroSection />

      {/* ── Below-the-fold (mounted progressively as user scrolls) ─ */}
      <Suspense fallback={<SectionLoader minHeight="80vh" />}>
        <AboutSection />
      </Suspense>

      <LazySection minHeight="80vh">
        <EducationSection />
      </LazySection>

      <LazySection minHeight="100vh">
        <ExperienceSection />
      </LazySection>

      <LazySection minHeight="70vh">
        <SkillsSection />
      </LazySection>

      <LazySection minHeight="80vh">
        <Projects />
      </LazySection>

      <LazySection minHeight="80vh">
        <ShopifyProjects />
      </LazySection>

      <LazySection minHeight="70vh">
        <UtilityToolsSection />
      </LazySection>

      <LazySection minHeight="70vh">
        <ContactSection />
      </LazySection>

      <LazySection minHeight="40vh">
        <FooterSection />
      </LazySection>
    </div>
  )
}
