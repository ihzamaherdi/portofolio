import SkillCard from '../../components/SkillCard/SkillCard'
import { skills } from '../../data/skills'
import './About.css'

const About = () => {
  const timeline = [
    {
      year: '2024',
      title: 'Awal Perjalanan Desain',
      description: 'Memulai belajar desain grafis menggunakan Figma dan Adobe Illustrator.'
    },
    {
      year: '2025',
      title: 'Mulai Ngoding',
      description: 'Memulai belajar HTML, CSS, dan JavaScript untuk membuat website pertama.'
    },
    {
      year: '2026',
      title: 'ReactJS Journey',
      description: 'Belajar ReactJS dan membangun berbagai aplikasi web modern yang lebih kompleks.'
    }
  ]

  const education = [
    {
      level: 'SD',
      school: 'SDIT Al-Adzievie',
      year: '2014 - 2020'
    },
    {
      level: 'SMP',
      school: 'SMP Tahfidz IDN',
      year: '2020 - 2023'
    },
    {
      level: 'SMA',
      school: 'SMA IT HSI Boarding School',
      year: '2023 - Sekarang'
    }
  ]

  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container">
          <h1 className="section-title">Tentang Saya</h1>
          <p className="section-subtitle">
            Mengenal lebih dekat dengan Ihza Maherdi
          </p>
        </div>
      </section>

      <section className="about-content">
        <div className="container">
          <div className="about-grid">
            <div className="about-profile glass-card">
              <div className="profile-header">
                <div className="profile-avatar">
                  <span>IM</span>
                </div>
                <div className="profile-info">
                  <h2>Ihza Maherdi</h2>
                  <p>Frontend Developer & Designer</p>
                </div>
              </div>
              <div className="profile-details">
                <div className="detail-item">
                  <span className="detail-icon">📅</span>
                  <span>2 Juli 2008</span>
                </div>
                <div className="detail-item">
                  <span className="detail-icon">📍</span>
                  <span>Depok, Indonesia</span>
                </div>
                <div className="detail-item">
                  <span className="detail-icon">✉️</span>
                  <span>mahediihza@gmail.com</span>
                </div>
                <div className="detail-item">
                  <span className="detail-icon">💬</span>
                  <span>089668779907</span>
                </div>
              </div>
            </div>

            <div className="about-text glass-card">
              <h3>Tentang Saya</h3>
              <p>
                Saya adalah seorang pelajar yang memiliki minat besar dalam bidang desain grafis, 
                pengembangan website, dan teknologi digital. Saya senang mempelajari hal-hal baru, 
                terutama yang berkaitan dengan coding menggunakan ReactJS dan desain visual yang modern.
              </p>
              <p>
                Selain itu saya memiliki hobi bermain futsal serta aktif mengembangkan keterampilan 
                kreatif dan teknis melalui berbagai proyek sekolah maupun proyek pribadi.
              </p>
              <p>
                Saya percaya bahwa desain yang baik dan kode yang bersih dapat menciptakan 
                pengalaman pengguna yang luar biasa.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="education-section">
        <div className="container">
          <h2 className="section-title">Pendidikan</h2>
          <p className="section-subtitle">Riwayat pendidikan</p>
          
          <div className="education-grid">
            {education.map((edu, index) => (
              <div key={index} className="education-card glass-card">
                <span className="edu-level">{edu.level}</span>
                <h3 className="edu-school">{edu.school}</h3>
                <p className="edu-year">{edu.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="timeline-section">
        <div className="container">
          <h2 className="section-title">Timeline Perjalanan</h2>
          <p className="section-subtitle">Perjalanan belajar dan berkembang</p>
          
          <div className="timeline">
            {timeline.map((item, index) => (
              <div key={index} className="timeline-item glass-card">
                <div className="timeline-year">{item.year}</div>
                <div className="timeline-content">
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="skills-section">
        <div className="container">
          <h2 className="section-title">Keahlian</h2>
          <p className="section-subtitle">Skill yang dikuasai</p>
          
          <div className="skills-grid">
            {skills.map((skill) => (
              <SkillCard key={skill.id} skill={skill} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
