import { Link } from 'react-router-dom'
import './ProjectCard.css'

const ProjectCard = ({ project }) => {
  const isInternal = project.liveUrl.startsWith('/')

  return (
    <div className="project-card glass-card">
      <div className="project-image">
        <img src={project.image} alt={project.name} />
        <div className="project-overlay">
          <span className="project-category-badge">{project.category}</span>
        </div>
      </div>
      <div className="project-content">
        <h3 className="project-name">{project.name}</h3>
        <p className="project-description">{project.description}</p>
        <div className="project-tech">
          {project.technology.map((tech, index) => (
            <span key={index} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>
        {isInternal ? (
          <Link to={project.liveUrl} className="project-btn">
            Lihat Project
          </Link>
        ) : (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-btn"
          >
            Lihat Project
          </a>
        )}
      </div>
    </div>
  )
}

export default ProjectCard
