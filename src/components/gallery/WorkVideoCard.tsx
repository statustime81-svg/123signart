import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { workVideoCardVariants } from './workVideoCardVariants'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'
import type { WorkVideo } from '../../data/workVideos'
import { useLanguage } from '../../i18n/LanguageContext'

interface WorkVideoCardProps {
  video: WorkVideo
  compact?: boolean
}

const CONTROL_HIDE_DELAY = 1200

const translations = {
  en: {
    videoAria: 'Signage project video',
    playAria: 'Play video',
    pauseAria: 'Pause video',
    muteAria: 'Mute video',
    unmuteAria: 'Unmute video',
  },
  hi: {
    videoAria: 'साइनेज प्रोजेक्ट वीडियो',
    playAria: 'वीडियो चलाएं',
    pauseAria: 'वीडियो रोकें',
    muteAria: 'वीडियो म्यूट करें',
    unmuteAria: 'वीडियो अनम्यूट करें',
  },
} as const

export default function WorkVideoCard({
  video,
  compact = false,
}: WorkVideoCardProps) {
  const { language } = useLanguage()
  const t = translations[language === 'hi' ? 'hi' : 'en']

  const cardRef = useRef<HTMLElement | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const hideTimerRef = useRef<number | null>(null)
  const [isMuted, setIsMuted] = useState(true)
  const [isPlaying, setIsPlaying] = useState(false)
  const [controlsVisible, setControlsVisible] = useState(true)
  const [hasError, setHasError] = useState(false)

  const clearHideTimer = useCallback(() => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current)
      hideTimerRef.current = null
    }
  }, [])

  const scheduleControlsHide = useCallback(() => {
    clearHideTimer()
    hideTimerRef.current = window.setTimeout(() => {
      setControlsVisible(false)
      hideTimerRef.current = null
    }, CONTROL_HIDE_DELAY)
  }, [clearHideTimer])

  const revealControls = useCallback(() => {
    setControlsVisible(true)
    if (isPlaying) scheduleControlsHide()
  }, [isPlaying, scheduleControlsHide])

  const loadAndPlay = useCallback(async () => {
    const element = videoRef.current
    if (!element) return

    if (!element.dataset.loaded) {
      element.src = video.src
      element.dataset.loaded = 'true'
      element.load()
    }

    try {
      await element.play()
      setIsPlaying(true)
      scheduleControlsHide()
    } catch (error) {
      setIsPlaying(false)
      setControlsVisible(true)
      console.warn(`Unable to play ${video.src}`, error)
    }
  }, [scheduleControlsHide, video.src])

  useEffect(() => {
    const card = cardRef.current
    const element = videoRef.current
    if (!card || !element) return

    if (!('IntersectionObserver' in window)) {
      const fallbackTimer = setTimeout(() => {
        void loadAndPlay()
      }, 0)
      return () => {
        clearTimeout(fallbackTimer)
        clearHideTimer()
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            void loadAndPlay()
          } else {
            element.pause()
            setIsPlaying(false)
            setControlsVisible(true)
            clearHideTimer()
          }
        })
      },
      { rootMargin: '120px 0px', threshold: 0.16 }
    )

    observer.observe(card)

    return () => {
      observer.disconnect()
      element.pause()
      clearHideTimer()
    }
  }, [clearHideTimer, loadAndPlay])

  const togglePlayback = async () => {
    const element = videoRef.current
    if (!element) return

    if (element.paused) {
      setControlsVisible(true)
      await loadAndPlay()
    } else {
      element.pause()
      clearHideTimer()
      setIsPlaying(false)
      setControlsVisible(true)
    }
  }

  const toggleMute = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation()
    const element = videoRef.current
    if (!element) return

    const nextMuted = !isMuted
    element.muted = nextMuted
    setIsMuted(nextMuted)
    revealControls()
  }

  const handleCardPointerMove = () => {
    if (!controlsVisible) setControlsVisible(true)
    if (isPlaying) scheduleControlsHide()
  }

  const handlePlayState = () => {
    setIsPlaying(true)
    scheduleControlsHide()
  }

  const handlePauseState = () => {
    setIsPlaying(false)
    setControlsVisible(true)
    clearHideTimer()
  }

  return (
    <motion.article
      ref={cardRef}
      variants={workVideoCardVariants}
      className={`group relative w-full ${
        compact ? 'max-w-[220px] sm:max-w-[225px]' : 'max-w-[230px]'
      }`}
    >
      <div className="pointer-events-none absolute -inset-2 rounded-[1.6rem] bg-[radial-gradient(ellipse_at_center,rgba(184,142,57,0.18),transparent_72%)] opacity-35 blur-xl transition-opacity duration-500 group-hover:opacity-100" />

      <div
        onPointerMove={handleCardPointerMove}
        onPointerEnter={() => setControlsVisible(true)}
        onPointerLeave={() => {
          if (isPlaying) scheduleControlsHide()
          else setControlsVisible(true)
        }}
        onTouchStart={revealControls}
        className="relative overflow-hidden rounded-[1.25rem] border border-[#C5A04B]/35 bg-[#0A1628] p-1.5 shadow-[0_14px_38px_rgba(10,22,40,0.14)] transition-all duration-500 group-hover:-translate-y-1.5 group-hover:border-[#C5A04B]/80 group-hover:shadow-[0_22px_48px_rgba(10,22,40,0.22)]"
      >
        <div
          className={`relative overflow-hidden rounded-[0.95rem] bg-[#071321] ${
            compact ? 'aspect-[3/5]' : 'aspect-[9/14]'
          }`}
        >
          <video
            ref={videoRef}
            muted={isMuted}
            loop
            playsInline
            preload="none"
            onPlay={handlePlayState}
            onPause={handlePauseState}
            onError={() => {
              setHasError(true)
              setControlsVisible(true)
            }}
            onClick={() => void togglePlayback()}
            aria-label={t.videoAria}
            className="absolute inset-0 h-full w-full cursor-pointer object-cover transition-transform duration-700 group-hover:scale-[1.025]"
          />

          {/* Keep the video surface clean: no titles, labels, counters or progress bars. */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/15" />

          {hasError && (
            <div className="absolute inset-0 flex items-center justify-center bg-[#071321]">
              <span className="rounded-full border border-[#C5A04B]/50 p-4 text-[#D4AF65]">
                <Play size={22} />
              </span>
            </div>
          )}

          <AnimatePresence>
            {!hasError && controlsVisible && (
              <>
                <motion.button
                  type="button"
                  key={isPlaying ? 'pause' : 'play'}
                  initial={{ opacity: 0, scale: 0.82 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.86 }}
                  transition={{ duration: 0.18 }}
                  onClick={(event) => {
                    event.stopPropagation()
                    void togglePlayback()
                  }}
                  aria-label={isPlaying ? t.pauseAria : t.playAria}
                  className="absolute left-1/2 top-1/2 z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/65 bg-[#071321]/55 text-white shadow-xl backdrop-blur-md transition-colors duration-200 hover:border-[#F5C542] hover:bg-[#F5C542] hover:text-[#0A1628] sm:h-14 sm:w-14"
                >
                  {isPlaying ? (
                    <Pause size={20} fill="currentColor" />
                  ) : (
                    <Play size={20} fill="currentColor" className="ml-0.5" />
                  )}
                </motion.button>

                <motion.button
                  type="button"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.18 }}
                  onClick={toggleMute}
                  aria-label={isMuted ? t.unmuteAria : t.muteAria}
                  aria-pressed={!isMuted}
                  className="absolute right-2.5 top-2.5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/55 bg-[#071321]/60 text-white shadow-lg backdrop-blur-md transition-colors duration-200 hover:border-[#F5C542] hover:bg-[#F5C542] hover:text-[#0A1628]"
                >
                  {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </motion.button>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.article>
  )
}