import React, { useState, useEffect } from 'react'

const Message = () => {
  const [showContent, setShowContent] = useState(false)
  const [hearts, setHearts] = useState([])

  useEffect(() => {
    // Generate hearts
    const newHearts = []
    for (let i = 0; i < 10; i++) {
      newHearts.push({
        id: i,
        left: Math.random() * 90,
        delay: Math.random() * 5,
        duration: 8 + Math.random() * 4,
      })
    }
    setHearts(newHearts)
    
    // Show content
    setTimeout(() => setShowContent(true), 500)
  }, [])

  const containerStyle = {
    minHeight: '100vh',
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
    background: 'linear-gradient(135deg, #fce7f3, #fdf2f8, #fef7ff, #fdf2f8, #fce7f3)',
    backgroundSize: '400% 400%',
    animation: 'gradientMove 12s ease infinite',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem',
  }

  const contentStyle = {
    maxWidth: '800px',
    width: '100%',
    textAlign: 'center',
    opacity: showContent ? 1 : 0,
    transform: showContent ? 'translateY(0)' : 'translateY(20px)',
    transition: 'all 1s ease',
    zIndex: 10,
    position: 'relative',
  }

  const titleStyle = {
    fontSize: 'clamp(2rem, 5vw, 4rem)',
    fontWeight: 'bold',
    color: '#ec4899',
    marginBottom: '3rem',
    fontFamily: '"Dancing Script", cursive',
    textShadow: '2px 2px 10px rgba(236,72,153,0.3)',
    lineHeight: '1.2',
  }

  const messageCardStyle = {
    backgroundColor: 'rgba(255,255,255,0.4)',
    backdropFilter: 'blur(10px)',
    borderRadius: '20px',
    padding: '2.5rem',
    boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
    border: '1px solid rgba(255,255,255,0.2)',
    marginBottom: '2rem',
    position: 'relative',
  }

  const messageTextStyle = {
    fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
    lineHeight: '1.8',
    color: '#374151',
    fontFamily: '"Dancing Script", cursive',
    fontWeight: '500',
  }

  const signatureStyle = {
    fontSize: 'clamp(1rem, 2vw, 1.3rem)',
    color: '#ec4899',
    fontFamily: '"Dancing Script", cursive',
    fontWeight: '600',
    marginTop: '1.5rem',
  }

  const heartStyle = (heart) => ({
    position: 'absolute',
    left: `${heart.left}%`,
    fontSize: '20px',
    color: '#f9a8d4',
    opacity: 0.6,
    animation: `floatUp ${heart.duration}s linear infinite`,
    animationDelay: `${heart.delay}s`,
    zIndex: 1,
    pointerEvents: 'none',
  })

  return (
    <>
      <div style={containerStyle}>
        {/* Floating Hearts */}
        {hearts.map(heart => (
          <div key={heart.id} style={heartStyle(heart)}>
            💕
          </div>
        ))}

        {/* Main Content */}
        <div style={contentStyle}>
          {/* Title */}
          <h1 style={titleStyle}>
            💖 Pesan dari Hati 💖
          </h1>

          {/* Message Card */}
          <div style={messageCardStyle}>
            {/* Quote marks */}
            <div style={{
              position: 'absolute',
              top: '10px',
              left: '15px',
              fontSize: '4rem',
              color: '#f9a8d4',
              opacity: 0.3,
              fontFamily: 'serif',
              lineHeight: '1',
            }}>
              "
            </div>
            <div style={{
              position: 'absolute',
              bottom: '10px',
              right: '15px',
              fontSize: '4rem',
              color: '#f9a8d4',
              opacity: 0.3,
              fontFamily: 'serif',
              lineHeight: '1',
            }}>
              "
            </div>

            {/* Message Text */}
            <div style={messageTextStyle}>
              <p style={{ marginBottom: '1.5rem' }}>
                "Aku mungkin tak pandai berkata, namun hatiku tahu siapa yang selalu membuatnya tenang. Di antara semua rasa yang datang dan pergi, hanya kamu yang bertahan sedalam ini..
              </p>
              <p style={{ marginBottom: '1.5rem' }}>
                Terima kasih sudah hadir—bahkan dalam diam pun kamu tetap berarti. Aku mencintaimu sepenuh hati, sungguh serius ingin kau menjadi pacarku. ❤️.
              </p>
              <p style={{ marginBottom: '0' }}>
                Meski saat ini kau belum siap membuka hatimu, melihat senyum dan tawamu sudah cukup membuat hariku bersinar. Kebahagiaanmu adalah kebahagiaan terindah bagiku aku akan selalu menunggumu dan setia untukmu ❤️🫶🏻. "
              </p>
            </div>
          </div>

          {/* Decorative Elements */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '1rem',
            marginBottom: '1.5rem',
          }}>
            <span style={{ fontSize: '1.5rem', color: '#ec4899' }}>💕</span>
            <span style={{ fontSize: '1.2rem' }}>✨</span>
            <span style={{ fontSize: '1.5rem', color: '#ec4899' }}>❤️</span>
            <span style={{ fontSize: '1.2rem' }}>✨</span>
            <span style={{ fontSize: '1.5rem', color: '#ec4899' }}>💕</span>
          </div>

          {/* Signature */}
          <div style={signatureStyle}>
            <p style={{ marginBottom: '0.5rem', fontStyle: 'italic' }}>
              Dengan segenap cinta,
            </p>
            <p style={{ fontSize: 'clamp(1.3rem, 3vw, 2rem)', fontWeight: 'bold' }}>
              Untukmu yang Terkasih 💕
            </p>
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Parisienne&display=swap');
        
        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        @keyframes floatUp {
          0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.7;
          }
          90% {
            opacity: 0.7;
          }
          100% {
            transform: translateY(-100px) rotate(180deg);
            opacity: 0;
          }
        }
        
        /* Responsive adjustments */
        @media (max-width: 768px) {
          body {
            font-size: 14px;
          }
        }
      `}</style>
    </>
  )
}

export default Message