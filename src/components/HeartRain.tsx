import { useEffect, useState } from "react"

interface Heart {
  id: number
  left: number
  animationDuration: number
  size: number
  opacity: number
  color: string
}

const HeartRain = () => {
  const [hearts, setHearts] = useState<Heart[]>([])

  const colors = ["text-pink-500", "text-red-500", "text-rose-500", "text-pink-400", "text-red-400"]

  useEffect(() => {
    const createHeart = () => {
      const newHeart: Heart = {
        id: Math.random(),
        left: Math.random() * 100,
        animationDuration: Math.random() * 3 + 5,
        size: Math.random() * 15 + 20, // 20-35px
        opacity: Math.random() * 0.7 + 0.3, // 0.3-1
        color: colors[Math.floor(Math.random() * colors.length)],
      }

      setHearts((prev) => [...prev, newHeart])

      // Remove heart after animation completes
      setTimeout(() => {
        setHearts((prev) => prev.filter((heart) => heart.id !== newHeart.id))
      }, newHeart.animationDuration * 1000)
    }

    // Create initial hearts
    for (let i = 0; i < 15; i++) {
      setTimeout(() => createHeart(), i * 200)
    }

    // Continue creating hearts
    const interval = setInterval(createHeart, 300)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className={`absolute ${heart.color} animate-fall`}
          style={{
            left: `${heart.left}%`,
            fontSize: `${heart.size}px`,
            opacity: heart.opacity,
            animationDuration: `${heart.animationDuration}s`,
            animationTimingFunction: "linear",
            animationFillMode: "forwards",
          }}
        >
          ♥️
        </div>
      ))}
    </div>
  )
}

export default HeartRain