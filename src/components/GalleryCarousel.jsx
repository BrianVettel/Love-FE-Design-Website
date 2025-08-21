import React, { useState, useEffect } from 'react'
import FrameItem from '../components/FrameItem'
// import FloatingHearts from '../components/FloatingHearts'

const images = [
  {
    src: '/images/photo1.jpg',
    caption: 'Saat kamu tersenyum di bawah matahari sore, dunia seperti ikut tersenyum.'
  },
  {
    src: '/images/photo2.jpg',
    caption: 'Kita duduk berdua tanpa kata, tapi hatiku bicara banyak.'
  },
  {
    src: '/images/photo3.jpg',
    caption: 'Kenangan itu, terekam tidak hanya di foto, tapi juga di dadaku.'
  }
]

const Gallery = () => {
  const [offsetY, setOffsetY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setOffsetY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section
      className="min-h-screen py-20 px-6 relative overflow-hidden"
      style={{
        background: `linear-gradient(to bottom right, rgba(253, 224, 224, 0.8), rgba(255, 244, 249, 0.9))`,
      }}
    >
      {/* Latar tekstur + parallax scroll effect */}
      <div
        className="absolute inset-0 bg-repeat z-0"
        style={{
          backgroundImage: `url('/assets/bg/paper-texture.jpg')`,
          backgroundAttachment: 'fixed',
          backgroundSize: '300px',
          opacity: 0.3,
          transform: `translateY(${offsetY * 0.2}px)`,
        }}
      ></div>

      {/* Floating hearts (jika sudah dibuat) */}
      {/* <FloatingHearts /> */}

      {/* Konten utama */}
      <div className="max-w-6xl mx-auto text-center relative z-10">
        <h1
          className="text-5xl md:text-6xl font-extrabold text-pink-600 mb-6 tracking-wider"
          style={{
            fontFamily: `'Dancing Script', cursive`,
            textShadow: '3px 3px 8px rgba(255, 182, 193, 0.4)'
          }}
        >
          💞 Bingkai Kenangan Kita 💞
        </h1>

        <p className="text-lg text-gray-700 mb-14 max-w-2xl mx-auto font-light italic tracking-wide">
          “Setiap foto menyimpan cerita, dan setiap kenangan menulis puisinya sendiri...”
        </p>

        <div className="space-y-20">
          {images.map((item, index) => (
            <FrameItem key={index} photo={item} reverse={index % 2 !== 0} />
          ))}
        </div>

        <div className="mt-24">
          <a
            href="/"
            className="inline-block text-pink-500 hover:text-pink-700 font-medium text-base transition duration-300"
          >
            ← Kembali ke Beranda
          </a>
        </div>
      </div>
    </section>
  )
}

export default Gallery
