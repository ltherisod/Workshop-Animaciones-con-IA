import { ArrowUpRight } from 'lucide-react'

const ProjectCard = ({ project, onSelect }) => {
  const Icon = project.icon

  return (
    <article className={`projectCard ${project.accent}`}>
      <div className="projectIcon">
        <Icon size={24} />
      </div>

      <div>
        <span className="badge">{project.category}</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>

      <div className="cardFooter">
        <span>{project.level}</span>
        <button onClick={() => onSelect(project)} aria-label={`Abrir detalle de ${project.title}`}>
          <ArrowUpRight size={18} />
        </button>
      </div>
    </article>
  )
}

export default ProjectCard
