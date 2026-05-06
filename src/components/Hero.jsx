import { ArrowRight, WandSparkles } from 'lucide-react'

const Hero = ({ onOpenModal }) => {
  return (
    <section className="hero" id="inicio">
      <div className="heroContent">
        <span className="eyebrow">
          <WandSparkles size={16} /> Workshop frontend + IA
        </span>

        <h1>Mejorá una interfaz React usando animaciones y Gemini Code Assist</h1>

        <p>
          Esta app ya viene armada para enfocarnos en lo visual: transiciones, efectos de hover,
          animaciones de entrada, modales animados y pequeños detalles que hacen que una interfaz se
          sienta más moderna.
        </p>

        <div className="heroActions">
          <button className="primaryButton" onClick={onOpenModal}>
            Ver idea del workshop
            <ArrowRight size={18} />
          </button>
          <a className="secondaryButton" href="#prompts">
            Ver prompts
          </a>
        </div>
      </div>

      <div className="heroPreview" aria-label="Vista previa de interfaz">
        <div className="previewTopbar">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div className="previewCard large"></div>
        <div className="previewGrid">
          <div></div>
          <div></div>
          <div></div>
        </div>
      </div>
    </section>
  )
}

export default Hero
