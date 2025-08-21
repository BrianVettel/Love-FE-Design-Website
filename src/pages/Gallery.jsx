import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import FrameItem from '../components/FrameItem';
import { HeartFilled, MessageOutlined, ArrowLeftOutlined, HomeOutlined } from '@ant-design/icons';
import { Button, Card, Space, Divider } from 'antd';

const images = [
  {
    src: '/images/photo1.jpg',
    caption: 'Sejak 16 Juli 2023, saat senyummu pertama kali menari di layar Instagram, aku tahu hatiku tak lagi sendiri. Takdir kemudian mempertemukan kita di panggung kampus undiksha acara integer TI, di mana kau bersinar sebagai idol kecil mengubah setiap detik menjadi kisah rindu terindah. Dari dunia maya ke tatap nyata, kau ajarkan aku tentang keajaiban cinta yang berani kupertahankan. ❤️.'
  },
  {
    src: '/images/photo2.jpg',
    caption: 'Di balik tatap lembutmu tersembunyi kebaikan sejati setiap gerak kecilmu memancarkan keimutan dan setiap tawamu menyalakan nyala sukacita di relung kalbuku🩷💖.'
  },
  {
    src: '/images/photo3.jpg',
    caption: 'Saat senyum manismu merekah, dunia seakan terhenti kebaikanmu jadi pelipur lara, keelokanmu membuat hati terbuai, tawa lucumu memercikkan kebahagiaan tiada tara, dan kecantikan eleganmu menambahkan kilau magis di setiap momen💖.'
  }
];

const Gallery = () => {
  const [offsetY, setOffsetY] = useState(0);
  const [showButton, setShowButton] = useState(false);
  const [hearts, setHearts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setOffsetY(window.scrollY);
      setShowButton(window.scrollY > 200);
    };

    window.addEventListener('scroll', handleScroll);
    generateHearts();
    launchLoveConfetti();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const generateHearts = () => {
    const newHearts = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      left: Math.random() * 95,
      delay: Math.random() * 8,
      duration: 12 + Math.random() * 6,
      size: 18 + Math.random() * 12
    }));
    setHearts(newHearts);
  };

  const launchLoveConfetti = () => {
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = {
      spread: 90,
      ticks: 120,
      gravity: 0.5,
      decay: 0.94,
      startVelocity: 30,
      shapes: ['text'],
      scalar: 1.5
    };

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);

      confetti({
        ...defaults,
        particleCount: 8,
        origin: { x: Math.random(), y: Math.random() * 0.5 },
        colors: ['#f472b6', '#f9a8d4', '#fbcfe8', '#fce7f3'],
        shape: 'text',
        text: ['💖', '💕', '❤️', '💝', '🌸']
      });
    }, 200);
  };

  const handleMessageClick = () => {
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#ff69b4', '#ff1493', '#ff6347', '#ffa500'],
      shapes: ['text'],
      text: ['💌', '💕', '💖', '💝', '🎀']
    });

    setTimeout(() => navigate('/message'), 1000);
  };

  const handleHomeClick = () => {
    confetti({
      particleCount: 100,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#ff69b4', '#ff1493', '#ffa500'],
      shapes: ['text'],
      text: ['🏠', '💕', '🌸']
    });

    setTimeout(() => navigate('/'), 800);
  };

  return (
    <section
      className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #ffe6ea 0%, #fce4ec 25%, #fff0f5 50%, #fde0e0 75%, #ffe6ea 100%)',
        backgroundSize: '400% 400%',
        backgroundAttachment: 'fixed',
        backgroundPosition: `center ${offsetY * 0.2}px`,
        animation: 'gradientShift 15s ease infinite'
      }}
    >
      {/* Floating Hearts */}
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="absolute text-pink-300 pointer-events-none z-10"
          style={{
            left: `${heart.left}%`,
            fontSize: `${heart.size}px`,
            opacity: 0.5,
            animation: `floatHeart ${heart.duration}s linear infinite`,
            animationDelay: `${heart.delay}s`
          }}
        >
          💕
        </div>
      ))}

      {/* Background Texture */}
      <div className="absolute inset-0 z-0 opacity-15 bg-[url('/assets/bg/paper-texture.jpg')] bg-repeat mix-blend-multiply pointer-events-none" />

      {/* Decorative Elements */}
      <div className="absolute top-20 left-8 sm:left-16 text-6xl sm:text-8xl opacity-25 pointer-events-none select-none animate-pulse">🌸</div>
      <div className="absolute top-32 right-8 sm:right-20 text-5xl sm:text-7xl opacity-25 pointer-events-none select-none animate-bounce">💖</div>
      <div className="absolute bottom-32 left-12 text-4xl sm:text-6xl opacity-20 pointer-events-none select-none">🦋</div>

      <div className="max-w-7xl mx-auto text-center relative z-20">
        {/* Header Section - Improved */}
        <div className="mb-12 sm:mb-16">
          {/* Decorative Line with Heart */}
          <div className="flex items-center justify-center mb-8 sm:mb-12">
            <div className="h-px bg-gradient-to-r from-transparent via-pink-400 to-transparent w-24 sm:w-32 lg:w-40"></div>
            <div className="mx-6 sm:mx-8 text-4xl sm:text-5xl animate-pulse">💞</div>
            <div className="h-px bg-gradient-to-r from-transparent via-pink-400 to-transparent w-24 sm:w-32 lg:w-40"></div>
          </div>

          {/* Main Title - Beautiful & Centered */}
          <div className="text-center mb-8 sm:mb-12">
            <h1 className="beautiful-title">
              💞 Bingkai Kenangan Kita 💞
            </h1>
          </div>

          {/* Quote Card - Improved Styling */}
          <div className="flex justify-center px-4">
            <Card 
              className="max-w-5xl w-full bg-white/25 backdrop-blur-md border-pink-200/50 shadow-2xl"
              style={{ borderRadius: '25px' }}
            >
              <div className="p-6 sm:p-8 lg:p-10">
                <div className="text-center space-y-6">
                  {/* Main Quote */}
                  <p className="beautiful-quote">
                    "Setiap foto menyimpan cerita, dan setiap kenangan menulis puisinya sendiri..."
                  </p>
                  
                  {/* Decorative Divider */}
                  <div className="flex items-center justify-center space-x-4 my-6">
                    <div className="h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent w-16"></div>
                    <div className="text-2xl text-pink-400">✨</div>
                    <div className="h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent w-16"></div>
                  </div>

                  {/* Subtitle */}
                  <div className="beautiful-subtitle">
                    Moments yang tak terlupakan bersama orang tersayang 💕
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Gallery Section - Improved Caption Layout */}
        <div className="space-y-16 sm:space-y-20 lg:space-y-24">
          {images.map((item, index) => (
            <div
              key={index}
              className="w-full max-w-6xl mx-auto transform hover:scale-105 transition-all duration-700 ease-out"
              style={{ animation: `fadeInUp 0.8s ease-out ${index * 0.4}s both` }}
            >
              <Card
                className="bg-white/35 backdrop-blur-md border-pink-200/50 shadow-2xl overflow-hidden"
                style={{ borderRadius: '25px' }}
              >
                <div className="p-4 sm:p-6 lg:p-8">
                  <FrameItem photo={item} reverse={index % 2 !== 0} />
                </div>
              </Card>
            </div>
          ))}
        </div>

        {/* Message Section - Enhanced */}
        <div className="mt-16 sm:mt-20 mb-8 sm:mb-12">
          <Card 
            className="bg-gradient-to-br from-white/40 to-pink-50/60 backdrop-blur-md border-pink-200/50 shadow-2xl max-w-4xl mx-auto"
            style={{ borderRadius: '25px' }}
          >
            <div className="p-6 sm:p-8 lg:p-10">
              <div className="flex justify-center mb-6">
                <div className="text-5xl sm:text-6xl animate-bounce">💕</div>
              </div>
              
              <h3 className="message-title">
                Ada yang ingin kukatakan...
              </h3>
              
              <p className="text-lg sm:text-xl text-gray-700 mb-8 sm:mb-10 italic leading-relaxed font-light text-center">
                Setelah melihat semua kenangan indah ini, hatiku ingin berbicara lebih dalam lagi denganmu
              </p>

              <div className="flex justify-center">
                <Button
                  type="primary"
                  shape="round"
                  icon={<MessageOutlined className="text-xl" />}
                  size="large"
                  onClick={handleMessageClick}
                  className="bg-gradient-to-r from-pink-500 via-pink-600 to-rose-500 border-none text-white shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-500"
                  style={{ 
                    padding: '1.5rem 3rem', 
                    fontSize: '1.3rem', 
                    fontWeight: '600',
                    height: 'auto',
                    minHeight: '65px'
                  }}
                >
                  <span className="ml-2">Baca Pesan Hatiku 💌</span>
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Navigation Section - Enhanced */}
        <Divider className="border-pink-300/50 my-8 sm:my-12" />
        
        <div className="mt-8 sm:mt-12">
          <Space 
            direction="vertical" 
            size="large" 
            className="w-full"
            style={{ display: 'flex', alignItems: 'center' }}
          >
            <Space wrap size="middle" className="justify-center">
              <Button
                type="default"
                shape="round"
                icon={<HomeOutlined className="text-lg" />}
                size="large"
                onClick={handleHomeClick}
                className="bg-white/60 backdrop-blur-sm border-pink-300/50 text-pink-600 shadow-md hover:shadow-lg hover:scale-105 hover:bg-pink-50/80 transition-all duration-300"
                style={{ 
                  padding: '1rem 2rem', 
                  fontSize: '1rem', 
                  fontWeight: '500',
                  height: 'auto',
                  minHeight: '50px'
                }}
              >
                <span className="ml-2">Kembali ke Beranda</span>
              </Button>

              <Button
                type="text"
                shape="round"
                icon={<ArrowLeftOutlined className="text-lg" />}
                size="large"
                onClick={() => window.history.back()}
                className="text-pink-500 hover:text-pink-700 hover:bg-pink-50/50 transition-all duration-300"
                style={{ 
                  padding: '1rem 2rem', 
                  fontSize: '1rem', 
                  fontWeight: '500',
                  height: 'auto',
                  minHeight: '50px'
                }}
              >
                <span className="ml-2">Halaman Sebelumnya</span>
              </Button>
            </Space>

            <div className="flex items-center justify-center space-x-3 text-pink-400 mt-6">
              <span className="text-xl sm:text-2xl animate-pulse">✨</span>
              <span className="text-base sm:text-lg italic font-medium">Made with Love & Dreams</span>
              <span className="text-xl sm:text-2xl animate-pulse">✨</span>
            </div>
          </Space>
        </div>
      </div>

      {/* Floating Action Button */}
      {showButton && (
        <div className="fixed bottom-6 right-6 z-50 animate-bounce">
          <Button
            type="primary"
            shape="circle"
            icon={<HeartFilled className="text-xl" />}
            size="large"
            onClick={handleMessageClick}
            className="bg-gradient-to-r from-pink-500 to-rose-500 border-none shadow-lg hover:shadow-xl"
            style={{ 
              width: '60px', 
              height: '60px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          />
        </div>
      )}

      {/* Enhanced CSS Animations & Styling */}
      <style jsx>{`
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes floatHeart {
          0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(-100px) rotate(360deg); opacity: 0; }
        }
        
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(60px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }

        /* Beautiful H1 Title - Centered & Elegant */
        .beautiful-title {
          font-family: 'Dancing Script', 'Brush Script MT', cursive !important;
          font-size: clamp(2.5rem, 7vw, 4.5rem) !important;
          font-weight: 700 !important;
          text-align: center !important;
          margin: 0 auto !important;
          padding: 1rem 0 !important;
          max-width: 90% !important;
          background: linear-gradient(135deg, #ec4899 0%, #f472b6 25%, #f9a8d4 50%, #fbbf24 75%, #f59e0b 100%) !important;
          background-size: 200% 200% !important;
          -webkit-background-clip: text !important;
          -webkit-text-fill-color: transparent !important;
          background-clip: text !important;
          letter-spacing: 0.02em !important;
          line-height: 1.3 !important;
          text-shadow: 0 2px 8px rgba(236, 72, 153, 0.3) !important;
          animation: shimmer 3s ease-in-out infinite !important;
          display: block !important;
        }

        /* Beautiful Quote Styling */
        .beautiful-quote {
          font-family: 'Georgia', 'Times New Roman', serif !important;
          font-size: clamp(1.2rem, 3vw, 1.75rem) !important;
          font-weight: 400 !important;
          font-style: italic !important;
          text-align: center !important;
          color: #6b7280 !important;
          line-height: 1.6 !important;
          letter-spacing: 0.01em !important;
          margin: 0 auto !important;
          max-width: 85% !important;
          position: relative !important;
        }

        .beautiful-quote::before {
          content: '"' !important;
          font-size: 3rem !important;
          color: #f472b6 !important;
          position: absolute !important;
          left: -1.5rem !important;
          top: -0.5rem !important;
          font-family: 'Dancing Script', cursive !important;
        }

        .beautiful-quote::after {
          content: '"' !important;
          font-size: 3rem !important;
          color: #f472b6 !important;
          position: absolute !important;
          right: -1.5rem !important;
          bottom: -1rem !important;
          font-family: 'Dancing Script', cursive !important;
        }

        /* Beautiful Subtitle */
        .beautiful-subtitle {
          font-family: 'Inter', 'Segoe UI', sans-serif !important;
          font-size: clamp(1rem, 2.5vw, 1.25rem) !important;
          font-weight: 600 !important;
          text-align: center !important;
          color: #ec4899 !important;
          letter-spacing: 0.025em !important;
          margin: 0 auto !important;
          max-width: 80% !important;
        }

        /* Message Title Styling */
        .message-title {
          font-family: 'Dancing Script', cursive !important;
          font-size: clamp(1.8rem, 5vw, 2.5rem) !important;
          font-weight: 700 !important;
          text-align: center !important;
          color: #ec4899 !important;
          margin: 0 auto 1.5rem !important;
          letter-spacing: 0.02em !important;
          line-height: 1.3 !important;
        }

        /* Responsive adjustments */
        @media (max-width: 768px) {
          .beautiful-title {
            font-size: clamp(2rem, 6vw, 3rem) !important;
            padding: 0.75rem 0 !important;
            max-width: 95% !important;
          }

          .beautiful-quote {
            font-size: clamp(1rem, 3.5vw, 1.4rem) !important;
            max-width: 90% !important;
          }

          .beautiful-quote::before,
          .beautiful-quote::after {
            font-size: 2.5rem !important;
          }

          .beautiful-subtitle {
            font-size: clamp(0.9rem, 3vw, 1.1rem) !important;
            max-width: 90% !important;
          }
        }

        @media (max-width: 480px) {
          .beautiful-title {
            font-size: clamp(1.5rem, 5vw, 2.5rem) !important;
            letter-spacing: 0.01em !important;
            max-width: 100% !important;
          }

          .beautiful-quote {
            font-size: clamp(0.95rem, 4vw, 1.2rem) !important;
            max-width: 95% !important;
          }

          .beautiful-quote::before,
          .beautiful-quote::after {
            font-size: 2rem !important;
          }

          .beautiful-subtitle {
            font-size: clamp(0.85rem, 3.5vw, 1rem) !important;
            max-width: 95% !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Gallery;