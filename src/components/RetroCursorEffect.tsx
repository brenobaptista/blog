import { useEffect, useContext, useState } from 'react'

import ThemeContext from '@/contexts/ThemeContext'
import Star from '@/styles/components/RetroCursorEffect'

interface Sparkle {
  id: number
  x: number
  y: number
  color: string
  drift: number
}

const COLORS = ['red', 'orange', 'yellow', 'green', 'blue', 'indigo', 'violet']
const DRIFTS = [-8, -4, 0, 4, 8]
const SPAWN_INTERVAL = 40

const pickRandom = <T,>(items: T[]) =>
  items[Math.floor(Math.random() * items.length)]

const RetroCursorEffect = () => {
  const { theme } = useContext(ThemeContext)
  const [sparkles, setSparkles] = useState<Sparkle[]>([])

  useEffect(() => {
    if (theme.mode !== 'retro') return

    let lastSpawn = 0

    const handleMouseMove = (e: MouseEvent) => {
      if (e.timeStamp - lastSpawn < SPAWN_INTERVAL) return

      lastSpawn = e.timeStamp
      const sparkle = {
        id: e.timeStamp,
        x: e.clientX,
        y: e.clientY,
        color: pickRandom(COLORS),
        drift: pickRandom(DRIFTS)
      }
      setSparkles(prev => [...prev, sparkle])
    }

    document.addEventListener('mousemove', handleMouseMove)

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      setSparkles([])
    }
  }, [theme.mode])

  const removeSparkle = (id: number) =>
    setSparkles(prev => prev.filter(sparkle => sparkle.id !== id))

  return sparkles.map(({ id, x, y, color, drift }) => (
    <Star
      key={id}
      $color={color}
      $drift={drift}
      style={{ left: x, top: y }}
      onAnimationEnd={() => removeSparkle(id)}
    />
  ))
}

export default RetroCursorEffect
