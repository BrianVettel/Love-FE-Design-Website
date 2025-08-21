// src/components/home/HeroSection.jsx
import React from 'react'
import { Typography } from 'antd'
import { HeartTwoTone } from '@ant-design/icons'
import PropTypes from 'prop-types'

const { Title, Paragraph } = Typography

export default function HeroSection({
  name = 'Nama Kamu',
  backgroundUrl = '/images/bg-hero.jpg',
  subtitle = 'Kamu adalah inspirasiku setiap hari. Ini adalah ruang kecil di internet untuk merayakan kebersamaan kita.'
}) {
  return (
    <section
      id="home"
      className={`
        relative flex items-center justify-center text-center min-h-screen
        bg-[url('${backgroundUrl}')] bg-cover bg-center
      `}
    >
      {/* Dark overlay agar teks kontras */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Konten */}
      <div className="relative z-10 px-4">
        <Title className="text-white font-extrabold text-4xl sm:text-5xl md:text-6xl">
          Untukmu, <span className="underline decoration-pink-500">{name}</span>
        </Title>

        <Paragraph className="max-w-xl mx-auto text-white/90 mt-4 text-lg sm:text-xl">
          {subtitle}
        </Paragraph>

        <HeartTwoTone
          twoToneColor="#eb2f96"
          className="mt-6 text-6xl animate-pulse"
        />
      </div>
    </section>
  )
}

HeroSection.propTypes = {
  name: PropTypes.string,
  backgroundUrl: PropTypes.string,
  subtitle: PropTypes.string
}
