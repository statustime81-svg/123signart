export interface WorkVideo {
  id: number
  title: string
  category: string
  description: string
  src: string
}

// Place the 18 files in: public/video/work/
// Required filenames: v1.mp4 through v18.mp4
export const workVideos: WorkVideo[] = Array.from(
  { length: 18 },
  (_, index) => {
    const number = index + 1
    const paddedNumber = String(number).padStart(2, '0')

    return {
      id: number,
      title: `Project Film ${paddedNumber}`,
      category: '123SIGNART · WORK IN MOTION',
      description: 'A closer look at the craft, details and finishing behind our signage work.',
      src: `/video/work/v${number}.mp4`,
    }
  },
)

export const homeWorkVideos = workVideos.slice(0, 5)
