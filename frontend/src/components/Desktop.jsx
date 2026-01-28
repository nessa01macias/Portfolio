import { useState } from 'react'
import DesktopIcon from './DesktopIcon'
import Window from './Window'
import ProfileWindow from './windows/ProfileWindow'
import AboutWindow from './windows/AboutWindow'
import ExperienceWindow from './windows/ExperienceWindow'
import ProjectsWindow from './windows/ProjectsWindow'
import AcademicWindow from './windows/AcademicWindow'
import ContactWindow from './windows/ContactWindow'
import MinesweeperWindow from './windows/MinesweeperWindow'
import Taskbar from './Taskbar'
import StartMenu from './StartMenu'
import './Desktop.css'

const Desktop = () => {
  const [windows, setWindows] = useState([
    {
      id: 'profile',
      title: 'Home',
      component: ProfileWindow,
      isOpen: true,
      isMinimized: false,
      zIndex: 1,
      position: { x: 100, y: 50 },
      size: { width: 800, height: 600 }
    }
  ])

  const [nextZIndex, setNextZIndex] = useState(2)
  const [isStartMenuOpen, setIsStartMenuOpen] = useState(false)
  
  const [iconPositions, setIconPositions] = useState({
    about: { x: 8, y: 8 },
    experience: { x: 8, y: 88 },
    projects: { x: 8, y: 168 },
    academic: { x: 8, y: 248 },
    contact: { x: 8, y: 328 },
    minesweeper: { x: 8, y: 408 },
  })

  const updateIconPosition = (iconId, newPosition) => {
    setIconPositions(prev => ({
      ...prev,
      [iconId]: newPosition
    }))
  }

  const openWindow = (id, title, component) => {
    const existingWindow = windows.find(w => w.id === id)
    
    if (existingWindow) {
      // If window exists, bring it to front and restore if minimized
      setWindows(prev => prev.map(w => 
        w.id === id 
          ? { ...w, isOpen: true, isMinimized: false, zIndex: nextZIndex }
          : w
      ))
      setNextZIndex(prev => prev + 1)
    } else {
      // Create new window
      const defaultSize = { width: 800, height: 600 }
      const largeSize = { width: 920, height: 640 }
      const windowSize = id === 'projects' ? largeSize : defaultSize

      const newWindow = {
        id,
        title,
        component,
        isOpen: true,
        isMinimized: false,
        zIndex: nextZIndex,
        position: { x: 150 + (windows.length * 30), y: 50 + (windows.length * 30) },
        size: windowSize
      }
      setWindows(prev => [...prev, newWindow])
      setNextZIndex(prev => prev + 1)
    }
  }

  const closeWindow = (id) => {
    setWindows(prev => prev.filter(w => w.id !== id))
  }

  const minimizeWindow = (id) => {
    setWindows(prev => prev.map(w => 
      w.id === id ? { ...w, isMinimized: true } : w
    ))
  }

  const restoreWindow = (id) => {
    setWindows(prev => prev.map(w => 
      w.id === id ? { ...w, isMinimized: false, zIndex: nextZIndex } : w
    ))
    setNextZIndex(prev => prev + 1)
  }

  const bringToFront = (id) => {
    setWindows(prev => prev.map(w => 
      w.id === id ? { ...w, zIndex: nextZIndex } : w
    ))
    setNextZIndex(prev => prev + 1)
  }

  const updateWindowPosition = (id, position) => {
    setWindows(prev => prev.map(w => 
      w.id === id ? { ...w, position } : w
    ))
  }

  const updateWindowSize = (id, size) => {
    setWindows(prev => prev.map(w => 
      w.id === id ? { ...w, size } : w
    ))
  }

  const desktopIcons = [
    { id: 'about', title: 'About Me', icon: '📄' },
    { id: 'experience', title: 'Experience', icon: '💼' },
    { id: 'projects', title: 'Projects', icon: '💡' },
    { id: 'academic', title: 'Academic', icon: '🎓' },
    { id: 'contact', title: 'Contact', icon: '📧' },
    { id: 'minesweeper', title: 'Minesweeper', icon: '💣' },
  ]

  const windowComponents = {
    about: AboutWindow,
    experience: ExperienceWindow,
    projects: ProjectsWindow,
    academic: AcademicWindow,
    contact: ContactWindow,
    minesweeper: MinesweeperWindow,
  }

  return (
    <div className="desktop">
      <div className="desktop-background">
        <img 
          src="/resources/trees.jpg" 
          alt="Desktop background"
          className="desktop-image"
        />
      </div>
      <div className="desktop-icons">
        {desktopIcons.map(icon => (
          <DesktopIcon
            key={icon.id}
            icon={icon.icon}
            label={icon.title}
            position={iconPositions[icon.id]}
            onPositionChange={(newPos) => updateIconPosition(icon.id, newPos)}
            onDoubleClick={() => openWindow(icon.id, icon.title, windowComponents[icon.id])}
          />
        ))}
      </div>

      {windows.map(window => (
        !window.isMinimized && (
          <Window
            key={window.id}
            id={window.id}
            title={window.title}
            zIndex={window.zIndex}
            position={window.position}
            size={window.size}
            onClose={() => closeWindow(window.id)}
            onMinimize={() => minimizeWindow(window.id)}
            onFocus={() => bringToFront(window.id)}
            onMove={updateWindowPosition}
            onResize={updateWindowSize}
          >
            <window.component />
          </Window>
        )
      ))}

      <Taskbar
        windows={windows}
        onRestore={restoreWindow}
        onFocus={bringToFront}
        onStartClick={() => setIsStartMenuOpen(!isStartMenuOpen)}
      />

      <StartMenu
        isOpen={isStartMenuOpen}
        onClose={() => setIsStartMenuOpen(false)}
        desktopIcons={desktopIcons}
        onIconClick={(id, title) => openWindow(id, title, windowComponents[id])}
      />
    </div>
  )
}

export default Desktop

