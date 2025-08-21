import { Button } from 'antd'
import { DownOutlined } from '@ant-design/icons'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <section
      id="beranda"
      style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}
    >
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: -1,
        }}
      >
        <source src="/video/love.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Konten Hero */}
      <div
        style={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          color: 'white',
          padding: '0 1rem',
        }}
      >
        <h1
          style={{
            fontSize: '3rem',
            fontWeight: 'bold',
            textShadow: '2px 2px 6px #000000',
          }}
        >
          Hai, Kamu yang Spesial 💖
        </h1>
        <p
          style={{
            fontSize: '1.2rem',
            maxWidth: '600px',
            marginTop: '1rem',
            textShadow: '1px 1px 4px #000000',
          }}
        >
          Website ini adalah ungkapan rasa, dari aku... untuk kamu. Tempat
          menyimpan kenangan dan harapan.
        </p>

        {/* Ganti href dengan Link ke halaman /gallery */}
        <Link to="/gallery">
          <Button
            type="primary"
            shape="round"
            size="large"
            icon={<DownOutlined />}
            style={{
              marginTop: '2rem',
              backgroundColor: '#ec4899',
              borderColor: '#ec4899',
              transition: 'transform 0.3s ease',
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = 'scale(1.05)')
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = 'scale(1)')
            }
          >
            Lihat Galeri
          </Button>
        </Link>
      </div>
    </section>
  )
}

export default Home
