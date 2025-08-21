import React, { useEffect, useState } from 'react'
import '../assets/floatingHearts.css'

const FloatingHearts = () => {
  const [hearts, setHearts] = useState([])

  useEffect(() => {
    const interval = setInterval(() => {
      const id = Date.now()
      setHearts((prev) => [
        ...prev,
        {
          id,
          left: Math.random() * 100, // posisi horizontal random
          size: 15 + Math.random() * 20 // ukuran random
        }
      ])
      // Auto-hapus setelah beberapa detik
      setTimeout(() => {
        setHearts((prev) => prev.filter((h) => h.id !== id))
      }, 6000)
    }, 500)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="heart-container">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="heart"
          style={{
            left: `${heart.left}%`,
            width: heart.size,
            height: heart.size,
          }}
        />
      ))}
    </div>
  )
}

export default FloatingHearts
