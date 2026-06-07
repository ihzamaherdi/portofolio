import { useState } from 'react'
import './ContactForm.css'

const ContactForm = ({ onSubmit, initialData = null }) => {
  const [formData, setFormData] = useState(initialData || {
    nama: '',
    email: '',
    pesan: ''
  })
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      })
    }
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.nama.trim()) {
      newErrors.nama = 'Nama harus diisi'
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email harus diisi'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Format email tidak valid'
    }
    if (!formData.pesan.trim()) {
      newErrors.pesan = 'Pesan harus diisi'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) {
      onSubmit(formData)
      setFormData({ nama: '', email: '', pesan: '' })
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="nama">Nama</label>
        <input
          type="text"
          id="nama"
          name="nama"
          value={formData.nama}
          onChange={handleChange}
          placeholder="Masukkan nama Anda"
          className={errors.nama ? 'error' : ''}
        />
        {errors.nama && <span className="error-message">{errors.nama}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Masukkan email Anda"
          className={errors.email ? 'error' : ''}
        />
        {errors.email && <span className="error-message">{errors.email}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="pesan">Pesan</label>
        <textarea
          id="pesan"
          name="pesan"
          value={formData.pesan}
          onChange={handleChange}
          placeholder="Tulis pesan Anda..."
          rows="5"
          className={errors.pesan ? 'error' : ''}
        ></textarea>
        {errors.pesan && <span className="error-message">{errors.pesan}</span>}
      </div>

      <button type="submit" className="btn btn-primary submit-btn">
        Kirim Pesan
      </button>
    </form>
  )
}

export default ContactForm
