// src/components/Navbar.jsx
import { Layout, Menu, Button, Modal, message } from 'antd'
import { HeartOutlined, GiftOutlined, StarOutlined, LockOutlined } from '@ant-design/icons'
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import confetti from 'canvas-confetti'

const { Header } = Layout

const Navbar = () => {
  const location = useLocation()
  const [current, setCurrent] = useState(location.pathname === '/' ? 'home' : location.pathname.slice(1))
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [secretRevealed, setSecretRevealed] = useState(false)

  const handleClick = (e) => {
    setCurrent(e.key)
  }

  // OPSI 1: Secret Love Letter/Poem
  const handleSecretClick = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff69b4', '#ff1493', '#ff6347', '#ffa500'],
      shapes: ['text'],
      text: ['💕', '💖', '🌹', '💝', '✨']
    })
    setIsModalVisible(true)
  }

  const handleModalClose = () => {
    setIsModalVisible(false)
  }

  // OPSI 2: Secret Countdown (untuk proposal)
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  const calculateTimeLeft = () => {
    // Set target date untuk proposal (contoh: 30 hari dari sekarang)
    const targetDate = new Date()
    targetDate.setDate(targetDate.getDate() + 30)
    
    const difference = targetDate - new Date()
    
    if (difference > 0) {
      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      })
    }
  }

  // OPSI 3: Secret Quiz tentang kenangan bersama
  const [quizVisible, setQuizVisible] = useState(false)
  const [quizScore, setQuizScore] = useState(0)

  const handleQuizClick = () => {
    setQuizVisible(true)
  }

  // OPSI 4: Secret Audio Message
  const handleAudioSecret = () => {
    message.success('🎵 Pesan suara rahasia akan segera diputar...', 3)
    confetti({
      particleCount: 150,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#ff69b4', '#ff1493', '#ffa500'],
      shapes: ['text'],
      text: ['🎵', '💕', '🎶', '💖']
    })
    // Di sini Anda bisa tambahkan audio player
    // const audio = new Audio('/path/to/your/voice-message.mp3')
    // audio.play()
  }

  return (
    <>
      <Header style={{ backgroundColor: 'white', boxShadow: '0 2px 8px #eb9feeff', padding: 0 }}>
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 24px',
            height: '64px',
          }}
        >
          {/* Logo */}
          <div
            className="logo"
            style={{
              fontWeight: 'bold',
              fontSize: '20px',
              color: '#ec4899',
            }}
          >
            For You💖
          </div>

          {/* Menu */}
          <Menu
            onClick={handleClick}
            selectedKeys={[current]}
            mode="horizontal"
            style={{
              flex: 1,
              justifyContent: 'center',
              borderBottom: 'none',
              background: 'transparent',
            }}
          >
            <Menu.Item key="home">
              <Link to="/">Beranda</Link>
            </Menu.Item>
            <Menu.Item key="gallery">
              <Link to="/gallery">Galeri</Link>
            </Menu.Item>
            <Menu.Item key="message">
              <Link to="/message">Pesan</Link>
            </Menu.Item>
          </Menu>

          {/* SECRET BUTTON OPTIONS - Pilih salah satu */}
          
          {/* OPSI 1: Secret Love Letter */}
          <Button
            type="primary"
            icon={<LockOutlined />}
            onClick={handleSecretClick}
            style={{
              backgroundColor: '#ec4899',
              borderColor: '#ec4899',
              borderRadius: '8px',
              padding: '0 16px',
              height: '36px',
              fontWeight: 'bold',
              boxShadow: '0 2px 4px rgba(236, 72, 153, 0.3)',
            }}
          >
            Secret Letter
          </Button>

          {/* OPSI 2: Countdown Timer */}
          {/* 
          <Button
            type="primary"
            icon={<StarOutlined />}
            onClick={calculateTimeLeft}
            style={{
              backgroundColor: '#ec4899',
              borderColor: '#ec4899',
              borderRadius: '8px',
              padding: '0 16px',
              height: '36px',
              fontWeight: 'bold',
            }}
          >
            Countdown
          </Button>
          */}

          {/* OPSI 3: Love Quiz */}
          {/* 
          <Button
            type="primary"
            icon={<GiftOutlined />}
            onClick={handleQuizClick}
            style={{
              backgroundColor: '#ec4899',
              borderColor: '#ec4899',
              borderRadius: '8px',
              padding: '0 16px',
              height: '36px',
              fontWeight: 'bold',
            }}
          >
            Quiz Cinta
          </Button>
          */}

          {/* OPSI 4: Audio Message */}
          {/* 
          <Button
            type="primary"
            icon={<HeartOutlined />}
            onClick={handleAudioSecret}
            style={{
              backgroundColor: '#ec4899',
              borderColor: '#ec4899',
              borderRadius: '8px',
              padding: '0 16px',
              height: '36px',
              fontWeight: 'bold',
            }}
          >
            Voice Message
          </Button>
          */}
        </div>
      </Header>

      {/* SECRET LOVE LETTER MODAL */}
      <Modal
        title={
          <div style={{ textAlign: 'center', color: '#ec4899' }}>
            <HeartOutlined style={{ marginRight: '8px' }} />
            Surat Cinta Rahasia
            <HeartOutlined style={{ marginLeft: '8px' }} />
          </div>
        }
        open={isModalVisible}
        onCancel={handleModalClose}
        footer={[
          <Button 
            key="close" 
            type="primary" 
            onClick={handleModalClose}
            style={{
              backgroundColor: '#ec4899',
              borderColor: '#ec4899',
            }}
          >
            Tutup dengan Senyuman 💕
          </Button>
        ]}
        width={600}
        style={{ top: 20 }}
      >
        <div style={{ 
          textAlign: 'center', 
          padding: '20px',
          background: 'linear-gradient(135deg, #ffe6ea, #fff0f5)',
          borderRadius: '10px',
          margin: '10px 0'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '20px' }}>💕</div>
          <h3 style={{ 
            color: '#ec4899', 
            marginBottom: '20px',
            fontFamily: 'Dancing Script, cursive',
            fontSize: '24px'
          }}>
            Rahasia Terdalam Hatiku...
          </h3>
          <p style={{ 
            fontSize: '16px', 
            lineHeight: '1.6', 
            color: '#666',
            fontStyle: 'italic'
          }}>
            "Setiap detik bersamamu saat kita jalan-jalan berdua maupun ama teman-teman itu adalah anugerah yang tak ternilai. 
            Kamu adalah alasan mengapa aku percaya pada keajaiban cinta. 
            Dalam setiap doa, aku selalu menyebut namamu dengan penuh harap. 
            Semoga suatu hari nanti, kita bisa bersama selamanya...
            Dari Zephyr16 Alias B.A.W "
          </p>
          <div style={{ marginTop: '20px', fontSize: '20px' }}>
            🌹 💖 🌹
          </div>
        </div>
      </Modal>

      {/* COUNTDOWN MODAL (untuk opsi 2) */}
      {timeLeft.days > 0 && (
        <Modal
          title="⏰ Countdown to Something Special"
          open={false} // Set true jika menggunakan opsi ini
          onCancel={() => setTimeLeft({days: 0, hours: 0, minutes: 0, seconds: 0})}
          footer={null}
        >
          <div style={{ textAlign: 'center', fontSize: '24px' }}>
            <div>{timeLeft.days} Hari</div>
            <div>{timeLeft.hours} Jam</div>
            <div>{timeLeft.minutes} Menit</div>
            <div>{timeLeft.seconds} Detik</div>
            <p style={{ marginTop: '20px', color: '#ec4899' }}>
              Menuju momen yang akan mengubah hidup kita... 💍
            </p>
          </div>
        </Modal>
      )}

      {/* QUIZ MODAL (untuk opsi 3) */}
      <Modal
        title="💕 Quiz Kenangan Kita"
        open={quizVisible}
        onCancel={() => setQuizVisible(false)}
        footer={null}
      >
        <div style={{ textAlign: 'center' }}>
          <h3>Seberapa ingat kamu dengan momen-momen kita?</h3>
          <p>Quiz ini berisi pertanyaan tentang kenangan manis kita bersama...</p>
          <Button 
            type="primary" 
            onClick={() => {
              message.success('Quiz akan segera dimulai! 💕')
              setQuizVisible(false)
            }}
            style={{
              backgroundColor: '#ec4899',
              borderColor: '#ec4899',
            }}
          >
            Mulai Quiz
          </Button>
        </div>
      </Modal>
    </>
  )
}

export default Navbar