// src/App.jsx
import React, { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { AnimatePresence } from 'framer-motion'

// Components
import Navbar from './components/Navbar'
import Footer from './components/Footer'

// Pages
import Home from './pages/Home'
import Gallery from './pages/Gallery'
import Message from './pages/Message'

export default function App() {
  const location = useLocation()

  useEffect(() => {
    AOS.init({ duration: 1000, once: true })
  }, [])

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 scroll-smooth relative">
      <Navbar />
      <main className="flex-grow relative z-10">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/message" element={<Message />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}
