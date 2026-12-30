import { useEffect, useState } from 'react'
import '../../styles/loader.css'

const CIRCLE_LENGTH = 2 * Math.PI * 49

export default function LoadingScreen() {
  const [dropComplete, setDropComplete] = useState(false)
  const [circleComplete, setCircleComplete] = useState(false)
  const [showBrand, setShowBrand] = useState(false)

  const [pageLoaded, setPageLoaded] = useState(
    document.readyState === 'complete'
  )

  const [isExiting, setIsExiting] = useState(false)
  const [isFinished, setIsFinished] = useState(false)

  // Detect page loading
  useEffect(() => {
    const handleLoad = () => setPageLoaded(true)

    window.addEventListener('load', handleLoad)

    return () => {
      window.removeEventListener('load', handleLoad)
    }
  }, [])

  // Reveal brand when circle is complete
  useEffect(() => {
    if (!circleComplete) return

    setShowBrand(true)
  }, [circleComplete])

  // Show logo, then smoothly remove loader
  useEffect(() => {
    if (!showBrand || !pageLoaded) return

    const exitTimer = window.setTimeout(() => {
      setIsExiting(true)
    }, 650)

    const removeTimer = window.setTimeout(() => {
      setIsFinished(true)
    }, 1100)

    return () => {
      window.clearTimeout(exitTimer)
      window.clearTimeout(removeTimer)
    }
  }, [showBrand, pageLoaded])

  if (isFinished) return null

  return (
    <div
      className={`loader-screen ${
        isExiting ? 'loader-exit' : ''
      }`}
    >
      {/* Golden Point Drop */}
      {!dropComplete && (
        <div
          className="loader-point"
          onAnimationEnd={() => setDropComplete(true)}
        />
      )}

      {/* Circle */}
      {dropComplete && (
        <div className="loader-circle">

          {/* Golden Colour Fill */}
          <div className="loader-fill" />

          {/* Circle Outline */}
          <svg
            className="loader-circle-svg"
            viewBox="0 0 120 120"
            aria-hidden="true"
          >
            <circle
              className="loader-circle-track"
              cx="60"
              cy="60"
              r="49"
            />

            <circle
              className="loader-circle-progress"
              cx="60"
              cy="60"
              r="49"
              strokeDasharray={CIRCLE_LENGTH}
              onAnimationEnd={() => setCircleComplete(true)}
            />
          </svg>

          {/* 123SIGNART Brand Text */}
          <div
            className={`loader-brand ${
              showBrand ? 'loader-brand-visible' : ''
            }`}
          >
            <span className="loader-brand-number">123</span>
            <span className="loader-brand-name">SIGNART</span>
          </div>

        </div>
      )}
    </div>
  )
}