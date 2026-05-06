import { X } from 'lucide-react'

const InfoModal = ({ project, onClose }) => {
  if (!project) return null

  const Icon = project.icon

  return (
    <div className="modalOverlay" role="presentation" onClick={onClose}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(event) => event.stopPropagation()}>
        <button className="closeButton" onClick={onClose} aria-label="Cerrar modal">
          <X size={20} />
        </button>

        <div className="modalIcon">
          <Icon size={28} />
        </div>

        <span className="badge">{project.category}</span>
        <h2 id="modal-title">{project.title}</h2>
        <p>{project.description}</p>

        <div className="modalList">
          <span>Ideal para practicar:</span>
          <ul>
            <li>Animaciones de entrada</li>
            <li>Efectos hover</li>
            <li>Transiciones suaves</li>
            <li>Revisión de código generado por IA</li>
          </ul>
        </div>
      </section>
    </div>
  )
}

export default InfoModal
