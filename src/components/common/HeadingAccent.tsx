interface HeadingAccentProps {
  text: string
  accentClassName?: string
}

/** Keeps the first part of a title in the editorial serif and highlights its final word in Romanesco. */
export default function HeadingAccent({
  text,
  accentClassName = 'text-[#B88E39]',
}: HeadingAccentProps) {
  const words = text.trim().split(/\s+/).filter(Boolean)

  if (words.length <= 1) {
    return <>{text}</>
  }

  const accent = words.pop() as string
  const leading = words.join(' ')

  return (
    <>
      {leading}{' '}
      <span className={`heading-script ${accentClassName}`}>{accent}</span>
    </>
  )
}
