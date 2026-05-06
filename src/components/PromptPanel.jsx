import { Copy } from 'lucide-react'

const prompts = [
  'Agregá animaciones de entrada suaves para el hero, las cards y las estadísticas usando solo CSS.',
  'Mejorá los efectos hover de las cards para que se sientan modernas, pero sin exagerar el movimiento.',
  'Animá el modal para que aparezca con fade y scale, y agregá una salida suave al cerrarlo.',
  'Revisá este CSS y proponé microinteracciones accesibles para botones, filtros y links.',
  'Agregá prefers-reduced-motion para respetar usuarios que tienen reducidas las animaciones del sistema.',
  'Explicame línea por línea qué cambios hiciste y por qué mejoran la experiencia visual.',
]

const PromptPanel = () => {
  return (
    <section className="section promptSection" id="prompts">
      <div className="sectionHeader">
        <div>
          <span className="sectionLabel">Gemini Code Assist</span>
          <h2>Prompts para usar durante la demo</h2>
        </div>
        <p>
          Estos prompts sirven como guía para mostrar que la IA acompaña el proceso, pero siempre revisamos y entendemos el código generado.
        </p>
      </div>

      <div className="promptList">
        {prompts.map((prompt) => (
          <article className="promptItem" key={prompt}>
            <p>{prompt}</p>
            <Copy size={18} />
          </article>
        ))}
      </div>
    </section>
  )
}

export default PromptPanel
