import React from 'react'

const FrameItem = ({ photo, reverse }) => {
  return (
    <div
      className={`flex flex-col md:flex-row items-center gap-6 ${
        reverse ? 'md:flex-row-reverse' : ''
      }`}
    >
      {/* Frame Foto */}
      <div className="relative w-full md:w-1/2 p-4 border-4 border-pink-300 bg-white rounded-2xl shadow-lg">
        <img
          src={photo.src}
          alt="Kenangan"
          className="w-full h-80 object-cover rounded-xl"
        />
        <div className="absolute top-2 left-2 text-xs bg-white/80 px-2 py-1 rounded text-pink-600 shadow">
          Momen Spesial
        </div>
      </div>

      {/* Deskripsi Elegan */}
      <div className="w-full md:w-1/2">
        <div className="bg-white/70 backdrop-blur-md p-6 rounded-xl shadow-lg border-l-4 border-pink-400">
          <div className="mb-2 flex items-center justify-center md:justify-start">
            <span className="text-pink-500 text-xl">💌</span>
            <span className="ml-2 text-pink-600 font-semibold tracking-wide uppercase text-sm">
              Catatan Kenangan
            </span>
          </div>
          <blockquote className="italic text-gray-700 font-serif text-lg leading-relaxed">
            {photo.caption}
          </blockquote>
        </div>
      </div>
    </div>
  )
}

export default FrameItem
