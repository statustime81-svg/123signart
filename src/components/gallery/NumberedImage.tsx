import { useState } from 'react'
import { Image as ImageIcon } from 'lucide-react'

const IMAGE_DIRECTORIES = ['/images/img', '/image/img', '/img']
const IMAGE_EXTENSIONS = ['png', 'jpg', 'jpeg', 'webp', 'avif']

function getNumberedImageCandidates(index: number): string[] {
  return IMAGE_DIRECTORIES.flatMap((directory) =>
    IMAGE_EXTENSIONS.map((extension) => `${directory}/img${index}.${extension}`),
  )
}

interface NumberedImageProps {
  index: number
  alt: string
  className?: string
  loading?: 'eager' | 'lazy'
}

export default function NumberedImage({
  index,
  alt,
  className = '',
  loading = 'lazy',
}: NumberedImageProps) {
  const candidates = getNumberedImageCandidates(index)
  const [candidateIndex, setCandidateIndex] = useState(0)
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        role="img"
        aria-label={`${alt} – image file not found`}
        className={`flex h-full min-h-40 w-full items-center justify-center bg-[#EEF0F2] text-[#9AA3AD] ${className}`}
      >
        <ImageIcon size={24} strokeWidth={1.4} />
      </div>
    )
  }

  return (
    <img
      src={candidates[candidateIndex]}
      alt={alt}
      loading={loading}
      decoding="async"
      draggable={false}
      onError={() => {
        if (candidateIndex < candidates.length - 1) {
          setCandidateIndex((current) => current + 1)
        } else {
          setFailed(true)
        }
      }}
      className={className}
    />
  )
}
