import { useState, useEffect, useCallback } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import Home from './pages/Home/Home'
import About from './pages/About/About'
import Project from './pages/Project/Project'
import Contact from './pages/Contact/Contact'

const SPARKLE_COLORS = ['#38bdf8', '#fbbf24', '#4ade80', '#f87171', '#818cf8']
const SPARKLE_DIRS = [
  { dx: -15, dy: -15 }, { dx: 15, dy: -10 }, { dx: -10, dy: 15 },
  { dx: 12, dy: 12 },  { dx: -8, dy: -12 },  { dx: 8, dy: 8 },
]

function SparkleEffect({ x, y, index }) {
  const dir = SPARKLE_DIRS[index % SPARKLE_DIRS.length]
  return (
    <div
      className="click-sparkle"
      style={{
        left: x,
        top: y,
        background: SPARKLE_COLORS[index % SPARKLE_COLORS.length],
        '--dx': `${dir.dx}px`,
        '--dy': `${dir.dy}px`,
        animationDelay: `${index * 0.05}s`,
      }}
    />
  )
}

function App() {
  const location = useLocation()
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [sparkles, setSparkles] = useState([])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location])

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleClick = useCallback((e) => {
    const sparkle = { id: Date.now(), x: e.clientX, y: e.clientY }
    setSparkles((prev) => [...prev, sparkle])
    setTimeout(() => {
      setSparkles((prev) => prev.filter((s) => s.id !== sparkle.id))
    }, 700)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="app" onClick={handleClick}>
      {sparkles.map((s) => (
        [...Array(6)].map((_, i) => (
          <SparkleEffect key={`${s.id}-${i}`} x={s.x} y={s.y} index={i} />
        ))
      ))}
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/project" element={<Project />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
      <button
        className={`back-to-top ${showBackToTop ? 'visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Back to top"
      />
    </div>
  )
}

export default App
