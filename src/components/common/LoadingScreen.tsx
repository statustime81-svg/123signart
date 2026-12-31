import { useEffect, useRef, useState } from 'react'
import '../../styles/loader.css'

const TOTAL_LOADER_MS = 4000
const EXIT_FADE_MS = 360
const BRAND_REVEAL_MS = 2860

export default function LoadingScreen() {
  const startedAt = useRef(Date.now())
  const [showBrand, setShowBrand] = useState(false)
  const [pageLoaded, setPageLoaded] = useState(
    typeof document !== 'undefined' && document.readyState === 'complete',
  )
  const [isExiting, setIsExiting] = useState(false)
  const [isFinished, setIsFinished] = useState(false)

  // Reveal the oversized wordmark only after the liquid has reached the top.
  useEffect(() => {
    const brandTimer = window.setTimeout(
      () => setShowBrand(true),
      BRAND_REVEAL_MS,
    )

    return () => window.clearTimeout(brandTimer)
  }, [])

  // Keep the loader up until the document has finished loading.
  useEffect(() => {
    if (pageLoaded) return

    const handleLoad = () => setPageLoaded(true)
    window.addEventListener('load', handleLoad, { once: true })

    return () => window.removeEventListener('load', handleLoad)
  }, [pageLoaded])

  // Four seconds total, including the final fade. If the page itself takes
  // longer than four seconds, reveal it only after the document is ready.
  useEffect(() => {
    if (!showBrand || !pageLoaded) return

    const elapsed = Date.now() - startedAt.current
    const waitBeforeExit = Math.max(0, TOTAL_LOADER_MS - elapsed - EXIT_FADE_MS)

    const exitTimer = window.setTimeout(() => setIsExiting(true), waitBeforeExit)
    const removeTimer = window.setTimeout(
      () => setIsFinished(true),
      waitBeforeExit + EXIT_FADE_MS,
    )

    return () => {
      window.clearTimeout(exitTimer)
      window.clearTimeout(removeTimer)
    }
  }, [showBrand, pageLoaded])

  if (isFinished) return null

  return (
    <div
      className={`loader-screen ${isExiting ? 'loader-screen--exit' : ''}`}
      role="status"
      aria-label="Loading 123SIGNART"
      aria-live="polite"
    >
      <div className="loader-corner loader-corner--top" aria-hidden="true" />
      <div className="loader-corner loader-corner--bottom" aria-hidden="true" />
      <div className="loader-soft-glow" aria-hidden="true" />

      {/* One gold drop falls into the exact centre of the screen. */}
      <div className="loader-drop" aria-hidden="true" />
      <div className="loader-impact" aria-hidden="true" />

      <div className="loader-stage">
        <div className="loader-circle-shell" aria-hidden="true">
          <div className="loader-circle-interior">
            <div className="loader-liquid">
              <div className="loader-wave loader-wave--back">
                <svg viewBox="0 0 1000 70" preserveAspectRatio="none">
                  <path d="M0 34 C80 -2 170 -2 250 34 S420 70 500 34 S670 -2 750 34 S920 70 1000 34 L1000 70 L0 70 Z" />
                </svg>
              </div>
              <div className="loader-wave loader-wave--front">
                <svg viewBox="0 0 1000 70" preserveAspectRatio="none">
                  <path d="M0 34 C80 8 170 8 250 34 S420 60 500 34 S670 8 750 34 S920 60 1000 34 L1000 70 L0 70 Z" />
                </svg>
              </div>
              <div className="loader-liquid-sheen" />
              <span className="loader-bubble loader-bubble--one" />
              <span className="loader-bubble loader-bubble--two" />
              <span className="loader-bubble loader-bubble--three" />
            </div>
          </div>

          <svg className="loader-circle-outline" viewBox="0 0 120 120" focusable="false">
            <defs>
              <linearGradient id="loaderGoldStroke" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f8e5a7" />
                <stop offset="48%" stopColor="#c49334" />
                <stop offset="100%" stopColor="#f5d981" />
              </linearGradient>
            </defs>
            <circle className="loader-circle-track" cx="60" cy="60" r="55" />
            <circle className="loader-circle-progress" cx="60" cy="60" r="55" />
            <circle className="loader-circle-inner-glint" cx="60" cy="60" r="50.5" />
          </svg>
        </div>

        {/* The wordmark is intentionally wider than the circle and rises out
            from its centre once the liquid has filled the circular vessel. */}
        <div
          className={`loader-brand ${showBrand ? 'loader-brand--visible' : ''}`}
          aria-hidden="true"
        >
          <span className="loader-brand-number">123</span>
          <span className="loader-brand-gold">SIGN</span>
          <span className="loader-brand-number">ART</span>
          <i className="loader-brand-spark" />
        </div>
      </div>
    </div>
  )
}
