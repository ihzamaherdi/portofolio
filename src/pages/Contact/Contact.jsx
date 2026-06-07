import { useState, useEffect } from 'react'
import ContactForm from '../../components/ContactForm/ContactForm'
import './Contact.css'

const STORAGE_KEY = 'portfolio_guestbook'

const Contact = () => {
  const [messages, setMessages] = useState(() => {
    try {
      const savedMessages = localStorage.getItem(STORAGE_KEY)
      return savedMessages ? JSON.parse(savedMessages) : []
    } catch (e) {
      console.error('Failed to parse messages:', e)
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages))
  }, [messages])

  const handleSubmit = (formData) => {
    const newMessage = {
      id: Date.now(),
      ...formData,
      timestamp: new Date().toISOString()
    }
    setMessages([newMessage, ...messages])
  }

  const formatDate = (isoString) => {
    const date = new Date(isoString)
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const deleteMessage = (id) => {
    setMessages(messages.filter(msg => msg.id !== id))
  }

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="container">
          <h1 className="section-title">Hubungi Saya</h1>
          <p className="section-subtitle">
            Punya pertanyaan atau ingin bekerja sama? Silakan hubungi saya!
          </p>
        </div>
      </section>

      <section className="contact-content">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-form-section glass-card">
              <h3>Kirim Pesan</h3>
              <ContactForm onSubmit={handleSubmit} />
            </div>

            <div className="contact-info">
              <div className="info-card glass-card">
                <h3>Informasi Kontak</h3>
                <div className="info-items">
                  <div className="info-item">
                    <span className="info-icon">✉️</span>
                    <div>
                      <p className="info-label">Email</p>
                      <p className="info-value">mahediihza@gmail.com</p>
                    </div>
                  </div>
                  <div className="info-item">
                    <span className="info-icon">💬</span>
                    <div>
                      <p className="info-label">WhatsApp</p>
                      <p className="info-value">089668779907</p>
                    </div>
                  </div>
                  <div className="info-item">
                    <span className="info-icon">📷</span>
                    <div>
                      <p className="info-label">Instagram</p>
                      <p className="info-value">@ihzayauu</p>
                    </div>
                  </div>
                  <div className="info-item">
                    <span className="info-icon">📍</span>
                    <div>
                      <p className="info-label">Lokasi</p>
                      <p className="info-value">Depok, Indonesia</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="guestbook-section">
        <div className="container">
          <h2 className="section-title">Buku Tamu</h2>
          <p className="section-subtitle">
            Pesan dari pengunjung ({messages.length})
          </p>

          {messages.length === 0 ? (
            <div className="empty-guestbook glass-card">
              <p>Belum ada pesan. Jadilah yang pertama meninggalkan pesan!</p>
            </div>
          ) : (
            <div className="guestbook-grid">
              {messages.map((msg) => (
                <div key={msg.id} className="guestbook-card glass-card">
                  <div className="guestbook-header">
                    <div className="guestbook-avatar">
                      {msg.nama.charAt(0).toUpperCase()}
                    </div>
                    <div className="guestbook-info">
                      <h4>{msg.nama}</h4>
                      <p>{formatDate(msg.timestamp)}</p>
                    </div>
                    <button
                      className="delete-btn"
                      onClick={() => deleteMessage(msg.id)}
                      aria-label="Hapus pesan"
                    >
                      ×
                    </button>
                  </div>
                  <div className="guestbook-email">
                    <span>📧</span> {msg.email}
                  </div>
                  <p className="guestbook-message">{msg.pesan}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Contact
