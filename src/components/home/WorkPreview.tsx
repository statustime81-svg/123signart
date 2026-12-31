import { useRef, useState } from 'react'
import { Volume2, VolumeX, Play, Pause } from 'lucide-react'
import { Link } from 'react-router'

const projects = [
  {
    video: '/video/work/v1.mp4',
  },
  {
    video: '/video/work/v2.mp4',
  },
  {
    video: '/video/work/v3.mp4',
  },
  {
    video: '/video/work/v4.mp4',
  },
  {
    video: '/video/work/v5.mp4',
  },
]

function WorkPreview() {
  const [activeSound, setActiveSound] = useState<number | null>(null)

  const [feedback, setFeedback] = useState<{
    index: number
    type: 'play' | 'pause'
  } | null>(null)

  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])
  const feedbackTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const toggleSound = (index: number) => {
    setActiveSound((current) => (current === index ? null : index))
  }

  const toggleVideo = (index: number) => {
    const video = videoRefs.current[index]

    if (!video) return

    if (video.paused) {
      video.play().catch(() => {
        console.warn('Video could not be played.')
      })

      setFeedback({ index, type: 'play' })
    } else {
      video.pause()
      setFeedback({ index, type: 'pause' })
    }

    if (feedbackTimer.current) {
      clearTimeout(feedbackTimer.current)
    }

    feedbackTimer.current = setTimeout(() => {
      setFeedback(null)
    }, 700)
  }

  return (
    <section className="overflow-hidden bg-[#F8F8F6] py-20 md:py-28">

      <div className="mx-auto w-full max-w-[1500px] px-5 md:px-8 xl:px-12">

        {/* SECTION HEADING */}
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">

          <div>
            <p className="mb-4 text-xs font-bold tracking-[0.3em] text-[#B88E39]">
              SELECTED WORK
            </p>

            <h2 className="text-4xl font-black leading-tight text-[#0D273E] md:text-6xl">
              MADE TO
              <br />
              <span className="heading-script text-[#B88E39]">
                BE SEEN.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-gray-500">
            Explore our signage projects, creative installations and
            branding solutions designed to make businesses stand out.
          </p>

        </div>

        {/* VIDEO CARDS */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 xl:grid-cols-5 xl:gap-x-5 2xl:gap-x-6">

          {projects.map((project, index) => (
            <div
              key={project.video}
              className="group relative min-w-0"
            >

              {/* PREMIUM GLOW */}
              <div className="pointer-events-none absolute -bottom-5 left-[12%] h-9 w-[76%] rounded-full bg-[#B88E39]/25 opacity-60 blur-xl transition-all duration-500 group-hover:bg-[#B88E39]/50 group-hover:opacity-100" />

              {/* VIDEO CARD */}
              <div
                className="relative aspect-[3/5] cursor-pointer overflow-hidden rounded-2xl border border-white/70 bg-[#0D273E] shadow-[0_10px_30px_rgba(13,39,62,0.12)] transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_18px_35px_rgba(13,39,62,0.18)]"
                onClick={() => toggleVideo(index)}
                role="button"
                tabIndex={0}
                aria-label={`Video ${index + 1}: play or pause`}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    toggleVideo(index)
                  }
                }}
              >

                {/* VIDEO */}
                <video
                  ref={(element) => {
                    videoRefs.current[index] = element
                  }}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src={project.video}
                  autoPlay
                  muted={activeSound !== index}
                  loop
                  playsInline
                  preload={index < 2 ? 'auto' : 'metadata'}
                />

                {/* VIDEO OVERLAY */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#071827]/20 via-transparent to-[#071827]/20" />

                {/* PLAY / PAUSE FEEDBACK */}
                {feedback?.index === index && (
                  <div
                    key={`${feedback.index}-${feedback.type}`}
                    className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
                  >
                    <div className="flex h-16 w-16 animate-[feedbackPop_0.7s_ease-out_forwards] items-center justify-center rounded-full border border-white/40 bg-[#071827]/65 text-white shadow-xl backdrop-blur-md">

                      {feedback.type === 'pause' ? (
                        <Pause size={27} fill="white" />
                      ) : (
                        <Play
                          size={27}
                          fill="white"
                          className="ml-1"
                        />
                      )}

                    </div>
                  </div>
                )}

                {/* SOUND CONTROL */}
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation()
                    toggleSound(index)
                  }}
                  aria-label={
                    activeSound === index
                      ? 'Mute video'
                      : 'Unmute video'
                  }
                  aria-pressed={activeSound === index}
                  className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-[#071827]/65 text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-[#D4AF65] hover:bg-[#B88E39]"
                >
                  {activeSound === index ? (
                    <Volume2 size={18} />
                  ) : (
                    <VolumeX size={18} />
                  )}
                </button>

                {/* HOVER BORDER */}
                <div className="pointer-events-none absolute inset-0 rounded-2xl border border-transparent transition-all duration-500 group-hover:border-[#D4AF65]/70" />

              </div>

              {/* GOLDEN LIGHT */}
              <div className="pointer-events-none absolute -bottom-1 left-1/2 h-[2px] w-1/2 -translate-x-1/2 rounded-full bg-[#D4AF65]/50 blur-[3px] transition-all duration-500 group-hover:w-4/5 group-hover:bg-[#D4AF65]" />

            </div>
          ))}

        </div>

        {/* EXPLORE MORE */}
        <div className="mt-14 text-center">
          <Link
            to="/videos"
            className="site-button site-button--secondary group inline-flex items-center gap-4 rounded-sm bg-[#0D273E] px-8 py-4 text-xs font-bold tracking-wider text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#B88E39]"
          >
            EXPLORE MORE WORK

            <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
              ↗
            </span>
          </Link>
        </div>

      </div>

      {/* FEEDBACK ANIMATION */}
      <style>{`
        @keyframes feedbackPop {
          0% {
            opacity: 0;
            transform: scale(0.65);
          }
          25% {
            opacity: 1;
            transform: scale(1.08);
          }
          65% {
            opacity: 1;
            transform: scale(1);
          }
          100% {
            opacity: 0;
            transform: scale(0.9);
          }
        }
      `}</style>

    </section>
  )
}

export default WorkPreview