import { useEffect, useState } from 'react'
import '../../styles/loader.css'

type LoaderPhase = 'drop' | 'filling' | 'reveal' | 'brand'

export default function LoadingScreen() {
  const [phase, setPhase] = useState<LoaderPhase>('drop')
  const [pageLoaded, setPageLoaded] = useState(
    () => document.readyState === 'complete',
  )
  const [minimumTimeReached, setMinimumTimeReached] = useState(false)
  const [isExiting, setIsExiting] = useState(false)
  const [isFinished, setIsFinished] = useState(false)

  // The loader animation takes 5 seconds. If the page needs longer,
  // keep the completed logo visible until the page has finished loading.
  useEffect(() => {
    const handleLoad = () => setPageLoaded(true)
    window.addEventListener('load', handleLoad)

    const fillTimer = window.setTimeout(() => {
      setPhase('filling')
    }, 450)

    // The liquid reaches the top before the wordmark appears.
    const filledTimer = window.setTimeout(() => {
      setPhase('reveal')
    }, 3050)

    const brandTimer = window.setTimeout(() => {
      setPhase('brand')
    }, 3450)

    // Reserve the final 550ms for the fade-out, keeping the minimum
    // visible duration at approximately five seconds.
    const minimumTimer = window.setTimeout(() => {
      setMinimumTimeReached(true)
    }, 4450)

    return () => {
      window.removeEventListener('load', handleLoad)
      window.clearTimeout(fillTimer)
      window.clearTimeout(filledTimer)
      window.clearTimeout(brandTimer)
      window.clearTimeout(minimumTimer)
    }
  }, [])

  // Exit only after both the five-second minimum and page load are complete.
  useEffect(() => {
    if (!minimumTimeReached || !pageLoaded) return

    setIsExiting(true)
    const finishTimer = window.setTimeout(() => {
      setIsFinished(true)
    }, 550)

    return () => window.clearTimeout(finishTimer)
  }, [minimumTimeReached, pageLoaded])

  if (isFinished) return null

  const liquidClass =
    phase === 'filling'
      ? 'loader-liquid loader-liquid--filling'
      : phase === 'reveal' || phase === 'brand'
        ? 'loader-liquid loader-liquid--filled'
        : 'loader-liquid'

  return (
    <div
      className={`loader-screen ${isExiting ? 'loader-screen--exit' : ''}`}
      role="status"
      aria-label="Loading 123SIGNART website"
      aria-busy={!isExiting}
    >
      {/* Soft metallic ribbons in the corners */}
      <div className="loader-ribbon loader-ribbon--top" aria-hidden="true" />
      <div className="loader-ribbon loader-ribbon--bottom" aria-hidden="true" />
      <div className="loader-corner-glow loader-corner-glow--top" aria-hidden="true" />
      <div className="loader-corner-glow loader-corner-glow--bottom" aria-hidden="true" />

      <div className={`loader-composition loader-composition--${phase}`}>
        <div className="loader-halo" aria-hidden="true" />

        <div className="loader-circle" aria-hidden="true">
          <div className="loader-circle-inner">
            <div className={liquidClass} />
            <div className="loader-droplet" />
          </div>

          <div className="loader-circle-outline loader-circle-outline--outer" />
          <div className="loader-circle-outline loader-circle-outline--inner" />
          <div className="loader-circle-glint" />

          <div
            className={`loader-brand ${phase === 'brand' ? 'loader-brand--visible' : ''}`}
            aria-hidden="true"
          >
            <div className="loader-brand-wordmark">
              <span className="loader-brand-number">123</span>
              <span className="loader-brand-name">SIGNART</span>
            </div>
            <span className="loader-brand-tagline">ALL WORK ADVANCE SOLUTION</span>
          </div>
        </div>

        <div className="loader-reflection" aria-hidden="true" />
      </div>
    </div>
  )
}
