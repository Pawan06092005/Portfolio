import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import FloatingMenu from './components/FloatingMenu'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Testimonials from './sections/Testimonials'
import Contact from './sections/Contact'
import CanvasView from './canvas/CanvasView'
import Loader from './components/Loader'
import { canvasItems } from './canvas/canvasData'
import { useCanvasPositions } from './hooks/useCanvasPositions'

/** Set to false if you don't want canvas positions saved in localStorage. */
const PERSIST_CANVAS_LAYOUT = true
/** Set to false to turn off the loading screen. */
const SHOW_LOADER = true

export default function App() {
  // `null` = closed. `{ focusId }` = open, optionally flying to one item.
  const [canvas, setCanvas] = useState(() => (window.location.hash === '#canvas' ? { focusId: null } : null))
  // Lives here so the arrangement survives closing/reopening the canvas.
  const layout = useCanvasPositions(canvasItems, { persist: PERSIST_CANVAS_LAYOUT })

  // Remember what opened the canvas so focus can return there afterwards.
  const returnFocusRef = useRef(null)

  const openCanvas = useCallback((focusId = null) => {
    returnFocusRef.current = document.activeElement
    setCanvas({ focusId: typeof focusId === 'string' ? focusId : null })
  }, [])
  const closeCanvas = useCallback(() => setCanvas(null), [])
  const restoreFocus = useCallback(() => {
    let el = returnFocusRef.current
    // Opened from the menu? That link is gone now, so return to the menu button.
    if (!(el instanceof HTMLElement) || !el.isConnected || el === document.body) {
      el = document.querySelector('[aria-controls="floating-menu"]')
    }
    el?.focus({ preventScroll: true })
    returnFocusRef.current = null
  }, [])

  // Keep #canvas in the URL while the canvas is open, so it can be linked.
  useEffect(() => {
    const base = window.location.pathname + window.location.search
    if (canvas) {
      if (window.location.hash !== '#canvas') history.pushState(null, '', `${base}#canvas`)
    } else if (window.location.hash === '#canvas') {
      history.replaceState(null, '', base)
    }
  }, [canvas])

  // Browser back button closes the canvas.
  useEffect(() => {
    const onPop = () => setCanvas(window.location.hash === '#canvas' ? { focusId: null } : null)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  // Loading screen. Set SHOW_LOADER to false to skip it entirely.
  const [loading, setLoading] = useState(SHOW_LOADER)
  const finishLoading = useCallback(() => {
    setLoading(false)
    // Always land on the hero: drop any section hash (e.g. /#about) and start at the top.
    if (window.location.hash && window.location.hash !== '#canvas') {
      history.replaceState(null, '', window.location.pathname + window.location.search)
    }
    requestAnimationFrame(() => window.scrollTo(0, 0))
  }, [])

  // Stop the browser restoring the old scroll position on reload.
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#about"
        className="sr-only z-[100] rounded-full bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <AnimatePresence>{loading && <Loader key="loader" onDone={finishLoading} />}</AnimatePresence>

      {/* The site mounts as the loader slides away, so the hero animates in view. */}
      {!loading && (
        <>
          <FloatingMenu onOpenCanvas={openCanvas} hidden={Boolean(canvas)} />

          <main inert={canvas ? true : undefined}>
            <Hero onOpenCanvas={openCanvas} />
            <About />
            <Skills />
            <Projects onShowOnCanvas={openCanvas} />
            <Experience />
            <Testimonials />
            <Contact />
          </main>
          <Footer onOpenCanvas={openCanvas} />
        </>
      )}

      <AnimatePresence onExitComplete={restoreFocus}>
        {canvas && !loading && (
          <CanvasView
            key="canvas"
            items={canvasItems}
            layout={layout}
            focusId={canvas.focusId}
            onClose={closeCanvas}
          />
        )}
      </AnimatePresence>
    </MotionConfig>
  )
}
