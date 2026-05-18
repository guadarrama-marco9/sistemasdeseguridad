import { useState } from 'react'
import Navbar from './components/Navbar'
import Videovigilancia from './components/Videovigilancia'
import ControlAcceso from './components/ControlAcceso'
import Alarmas from './components/Alarmas'

function App() {
  const [activeTab, setActiveTab] = useState('videovigilancia')

  const renderContent = () => {
    switch (activeTab) {
      case 'videovigilancia':
        return <Videovigilancia />
      case 'acceso':
        return <ControlAcceso />
      case 'alarmas':
        return <Alarmas />
      default:
        return <Videovigilancia />
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="max-w-7xl mx-auto">
        {renderContent()}
      </main>
    </div>
  )
}

export default App
