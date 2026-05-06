import { Sparkles } from 'lucide-react'

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="brand">
        <span className="brandIcon">
          <Sparkles size={20} />
        </span>
        <span>MotionLab IA</span>
      </div>

      <nav className="navLinks" aria-label="Navegación principal">
        <a href="#inicio">Inicio</a>
        <a href="#proyectos">Proyectos</a>
        <a href="#prompts">Prompts</a>
      </nav>
    </header>
  )
}

export default Navbar
