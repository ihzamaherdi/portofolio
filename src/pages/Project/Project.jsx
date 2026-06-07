import { useState } from 'react'
import ProjectCard from '../../components/ProjectCard/ProjectCard'
import { projects } from '../../data/projects'
import './Project.css'

const Project = () => {
  const [filter, setFilter] = useState('All')

  const categories = ['All', 'React', 'Tahfidz', 'English']

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter(project => project.category === filter)

  return (
    <div className="project-page">
      <section className="project-hero">
        <div className="container">
          <h1 className="section-title">Project</h1>
          <p className="section-subtitle">
            Kumpulan project yang telah saya buat
          </p>
        </div>
      </section>

      <section className="project-content">
        <div className="container">
          <div className="project-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={`filter-btn ${filter === category ? 'active' : ''}`}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="no-projects">
              <p>Tidak ada project dalam kategori ini.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Project
