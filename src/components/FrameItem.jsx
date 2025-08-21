import React from 'react'
import { Row, Col, Card } from 'antd'

const FrameItem = ({ photo, reverse }) => {
  const DeskripsiCard = (
    <div
      data-aos={reverse ? 'fade-left' : 'fade-right'}
      data-aos-duration="1000"
      data-aos-delay="100"
      className="p-6 md:p-8 rounded-2xl border-2 shadow-md backdrop-blur-md transition-transform duration-500 hover:scale-[1.02]"
      style={{
        backgroundImage: `url('/assets/bg/paper.jpg')`,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        fontFamily: `'Dancing Script', cursive`,
        color: '#4b2e2e',
        minHeight: '200px',
        borderColor: '#f9a8d4',
        boxShadow: '0 6px 24px rgba(249, 168, 212, 0.4)',
      }}
    >
      <div className="mb-4 flex items-center gap-2 text-pink-700">
        <span className="text-2xl">📓</span>
        <span className="font-semibold tracking-wide uppercase text-sm">
          Catatan Diary
        </span>
        <div className="flex-grow border-b border-pink-200 ml-3 mt-1"></div>
      </div>
      <blockquote className="italic text-lg md:text-xl leading-relaxed drop-shadow-sm">
        “{photo.caption}”
      </blockquote>
    </div>
  )

  const FotoCard = (
    <div
      data-aos={reverse ? 'zoom-in-left' : 'zoom-in-right'}
      data-aos-duration="1200"
      className="transition-transform duration-500 hover:scale-[1.03]"
    >
      <Card
        hoverable
        style={{
          maxWidth: 320,
          margin: 'auto',
          borderRadius: '1rem',
          boxShadow: '0 6px 18px rgba(0, 0, 0, 0.15)',
        }}
        bodyStyle={{ padding: '8px' }}
        cover={
          <img
            alt="Kenangan"
            src={photo.src}
            className="h-[240px] object-cover rounded-t-xl"
          />
        }
      >
        <p className="text-center text-xs text-pink-600 italic tracking-wide">
          💞 Momen Spesial
        </p>
      </Card>
    </div>
  )

  return (
    <Row
      gutter={[32, 32]}
      align="middle"
      justify="center"
      className="mb-24"
    >
      {reverse ? (
        <>
          <Col xs={24} md={12}>{DeskripsiCard}</Col>
          <Col xs={24} md={10}>{FotoCard}</Col>
        </>
      ) : (
        <>
          <Col xs={24} md={10}>{FotoCard}</Col>
          <Col xs={24} md={12}>{DeskripsiCard}</Col>
        </>
      )}
    </Row>
  )
}

export default FrameItem
