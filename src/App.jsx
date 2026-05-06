import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import ProjectGrid from './components/ProjectGrid'
import PromptPanel from './components/PromptPanel'
import InfoModal from './components/InfoModal'
import { projects } from './data/projects'

const App = () => {
  const [selectedCategory, setSelectedCategory] = useState('Todos')
  const [selectedProject, setSelectedProject] = useState(null)

  const openWorkshopModal = () => {
    setSelectedProject(projects[2])
  }

  return (
    <main>
      <Navbar />
      <Hero onOpenModal={openWorkshopModal} />
      <Stats />
      <ProjectGrid
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        onSelectProject={setSelectedProject}
      />
      <PromptPanel />
      <InfoModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </main>
  )
}

export default App
