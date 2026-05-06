# MotionLab IA - Workshop Animaciones con IA

App base para el workshop **“Animaciones con IA: cómo mejorar una interfaz React usando Gemini Code Assist”**.

La app está hecha con React + Vite y no usa APIs externas, pagos ni configuraciones complejas. La idea es que la interfaz ya esté lista para que durante el workshop se trabaje sobre mejoras visuales: animaciones, transiciones, efectos hover, modales animados y microinteracciones.

## Cómo ejecutar el proyecto

```bash
npm install
npm run dev
```

Luego abrir la URL local que muestre Vite en la terminal.

## Qué trae la app

- Navbar simple.
- Hero visual.
- Cards de estadísticas.
- Filtros por categoría.
- Cards de proyectos.
- Modal de detalle.
- Sección con prompts para usar con Gemini Code Assist.
- CSS base preparado para mejorar con IA.

## Archivos principales

```txt
src/
  App.jsx
  styles.css
  components/
    Navbar.jsx
    Hero.jsx
    Stats.jsx
    ProjectGrid.jsx
    ProjectCard.jsx
    PromptPanel.jsx
    InfoModal.jsx
  data/
    projects.js
```

## Prompts sugeridos para la demo

1. Agregá animaciones de entrada suaves para el hero, las cards y las estadísticas usando solo CSS.
2. Mejorá los efectos hover de las cards para que se sientan modernas, pero sin exagerar el movimiento.
3. Animá el modal para que aparezca con fade y scale, y agregá una salida suave al cerrarlo.
4. Revisá este CSS y proponé microinteracciones accesibles para botones, filtros y links.
5. Agregá prefers-reduced-motion para respetar usuarios que tienen reducidas las animaciones del sistema.
6. Explicame línea por línea qué cambios hiciste y por qué mejoran la experiencia visual.

## Idea pedagógica

La app no busca sorprender por lógica compleja. Busca mostrar cómo una interfaz común puede mejorar mucho con pequeños cambios visuales bien pensados, usando IA como asistente y no como reemplazo del criterio del desarrollador.
