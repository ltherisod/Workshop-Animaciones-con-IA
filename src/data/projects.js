import { Bot, Code2, LayoutDashboard, Sparkles } from 'lucide-react'

export const projects = [
  {
    id: 1,
    title: 'Landing para curso online',
    category: 'Frontend',
    level: 'Inicial',
    description: 'Una página simple para presentar un curso, mostrar beneficios y llevar al usuario a una acción principal.',
    icon: LayoutDashboard,
    accent: 'violet',
  },
  {
    id: 2,
    title: 'Panel de métricas visuales',
    category: 'Dashboard',
    level: 'Intermedio',
    description: 'Cards con datos ficticios, estados destacados y una sección preparada para sumar microinteracciones.',
    icon: Code2,
    accent: 'blue',
  },
  {
    id: 3,
    title: 'Asistente visual con IA',
    category: 'IA',
    level: 'Inicial',
    description: 'Una interfaz tipo asistente donde se puede abrir un modal y simular recomendaciones de mejora.',
    icon: Bot,
    accent: 'green',
  },
  {
    id: 4,
    title: 'Galería de componentes',
    category: 'UI',
    level: 'Inicial',
    description: 'Un espacio para practicar hover, foco, estados activos, botones, badges y animaciones de entrada.',
    icon: Sparkles,
    accent: 'pink',
  },
]

export const stats = [
  { id: 1, label: 'Componentes', value: '12' },
  { id: 2, label: 'Microinteracciones', value: '8' },
  { id: 3, label: 'Prompts listos', value: '6' },
]
