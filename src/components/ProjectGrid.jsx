import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'

const ProjectGrid = ({ selectedCategory, onCategoryChange, onSelectProject }) => {
  const categories = ['Todos', 'Frontend', 'Dashboard', 'IA', 'UI']

  const visibleProjects =
    selectedCategory === 'Todos'
      ? projects
      : projects.filter((project) => project.category === selectedCategory)

  return (
    <section className="section" id="proyectos">
      <div className="sectionHeader">
        <div>
          <span className="sectionLabel">Zona práctica</span>
          <h2>Componentes listos para mejorar con IA</h2>
        </div>
        <p>
          La base está simple a propósito. Durante el workshop vamos a pedirle a la IA que mejore la experiencia visual sin romper la lógica.
        </p>
      </div>

      <div className="filters" aria-label="Filtros de proyectos">
        {categories.map((category) => (
          <button
            key={category}
            className={selectedCategory === category ? 'filter active' : 'filter'}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="projectGrid">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.id} project={project} onSelect={onSelectProject} />
        ))}
      </div>
    </section>
  )
}

export default ProjectGrid
