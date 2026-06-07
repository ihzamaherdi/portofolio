import './SkillCard.css'

const SkillCard = ({ skill }) => {
  return (
    <div className="skill-card glass-card">
      <div className="skill-header">
        <h3 className="skill-name">{skill.name}</h3>
        <span className="skill-category">{skill.category}</span>
      </div>
      <div className="skill-bar">
        <div className="skill-progress">
          <div
            className="skill-progress-bar"
            style={{ width: `${skill.level}%` }}
          ></div>
        </div>
        <span className="skill-percentage">{skill.level}%</span>
      </div>
    </div>
  )
}

export default SkillCard
