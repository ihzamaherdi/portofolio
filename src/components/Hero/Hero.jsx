import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Hero.css'

const SPLASHES = [
  'Also try Minecraft!',
  'Diamonds forever!',
  'Server request accepted!',
  'Creeper? Aww man!',
  'Mining away...',
  'Crafting magic!',
  'Powered by Redstone!',
  'Notch approved!',
  'Enchanting!',
  'Block by block!',
  'Exploration time!',
  'Build something awesome!',
]

const MinecraftAvatar = () => (
  <svg viewBox="0 0 8 8" className="mc-avatar" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="0" width="6" height="1" fill="#5a3d2b" />
    <rect x="0" y="1" width="8" height="1" fill="#5a3d2b" />
    <rect x="0" y="2" width="8" height="1" fill="#5a3d2b" />
    <rect x="0" y="3" width="1" height="4" fill="#5a3d2b" />
    <rect x="7" y="3" width="1" height="4" fill="#5a3d2b" />
    <rect x="1" y="3" width="6" height="1" fill="#c4956a" />
    <rect x="1" y="4" width="6" height="1" fill="#c4956a" />
    <rect x="2" y="5" width="4" height="1" fill="#c4956a" />
    <rect x="1" y="6" width="6" height="1" fill="#c4956a" />
    {/* eyes */}
    <rect x="2" y="3" width="1" height="1" fill="#ffffff" />
    <rect x="5" y="3" width="1" height="1" fill="#ffffff" />
    <rect x="2" y="3" width="1" height="1" fill="#2d5a9e" opacity="0.5" />
    <rect x="5" y="3" width="1" height="1" fill="#2d5a9e" opacity="0.5" />
    {/* mouth */}
    <rect x="2" y="6" width="4" height="1" fill="#8b5e3c" />
    {/* bottom hair */}
    <rect x="1" y="7" width="6" height="1" fill="#5a3d2b" />
  </svg>
)

const Hero = () => {
  const [splash] = useState(() => (
    SPLASHES[Math.floor(Math.random() * SPLASHES.length)]
  ))

  return (
    <section className="hero">
      <div className="hero-bg">
        <div className="hero-particles">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="particle"></div>
          ))}
        </div>
        <div className="hero-gradient"></div>
      </div>

      <div className="hero-content">
        <div className="hero-image-wrapper">
          <div className="hero-image">
            <MinecraftAvatar />
          </div>
        </div>

        <h1 className="hero-name">Ihza Maherdi</h1>
        <p className="hero-splash">{splash}</p>
        <p className="hero-tagline">
          <span className="tagline-item">Designer</span>
          <span className="tagline-divider">•</span>
          <span className="tagline-item">Frontend Developer</span>
          <span className="tagline-divider">•</span>
          <span className="tagline-item">Creative Learner</span>
        </p>

        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-number">8</span>
            <span className="stat-label">Project</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number">9</span>
            <span className="stat-label">Skill</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number">3+</span>
            <span className="stat-label">Tahun</span>
          </div>
        </div>

        <div className="hero-actions">
          <Link to="/project" className="btn btn-primary">
            Lihat Project
          </Link>
          <Link to="/contact" className="btn btn-outline">
            Hubungi Saya
          </Link>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="scroll-arrow"></div>
      </div>
    </section>
  )
}

export default Hero
