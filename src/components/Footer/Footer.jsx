import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      name: 'Email',
      url: 'mailto:mahediihza@gmail.com',
      icon: '✉️'
    },
    {
      name: 'WhatsApp',
      url: 'https://wa.me/6289668779907',
      icon: '💬'
    },
    {
      name: 'Instagram',
      url: 'https://instagram.com/ihzayauu',
      icon: '📷'
    }
  ]

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="logo-text">Ihza</span>
              <span className="logo-dot">.</span>
            </Link>
            <p className="footer-tagline">
              Designer • Frontend Developer • Creative Learner
            </p>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <div className="footer-nav">
              <Link to="/">Home</Link>
              <Link to="/about">About</Link>
              <Link to="/project">Project</Link>
              <Link to="/contact">Contact</Link>
            </div>
          </div>

          <div className="footer-social">
            <h4>Connect</h4>
            <div className="social-links">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  <span className="social-icon">{link.icon}</span>
                  <span>{link.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Ihza Maherdi. All rights reserved.</p>
          <p className="footer-location">Depok, Indonesia</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
