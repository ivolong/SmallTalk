import { useEffect, useState } from "react"

export function Typewriter({
  text,
  speed = 1,
  onUpdate,
}: {
  text: string
  speed?: number
  onUpdate?: () => void
}) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => {
        if (prev >= text.length) {
          clearInterval(interval)
          return prev
        }

        return prev + 1
      })
    }, speed)

    return () => clearInterval(interval)
  }, [text, speed])

  useEffect(() => {
    onUpdate?.()
  }, [index, onUpdate])

  return <span>{text.slice(0, index)}</span>
}
