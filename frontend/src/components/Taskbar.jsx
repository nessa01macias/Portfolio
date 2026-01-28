import './Taskbar.css'

const Taskbar = ({ windows, onRestore, onFocus, onStartClick }) => {
  const openWindows = windows.filter(w => w.isOpen)

  const getWindowIcon = (windowId) => {
    const iconMap = {
      'profile': (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="8" cy="6" r="3" stroke="currentColor" strokeWidth="1.5" fill="none"/>
          <path d="M3 14c0-2.5 2-4.5 5-4.5s5 2 5 4.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
        </svg>
      ),
      'about': (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="2" width="12" height="12" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none"/>
          <line x1="2" y1="5" x2="14" y2="5" stroke="currentColor" strokeWidth="1.5"/>
        </svg>
      ),
      'experience': (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="4" width="12" height="10" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none"/>
          <path d="M6 4V2h4v2" stroke="currentColor" strokeWidth="1.5" fill="none"/>
        </svg>
      ),
      'projects': (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="3" y="3" width="10" height="10" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none"/>
          <line x1="3" y1="6" x2="13" y2="6" stroke="currentColor" strokeWidth="1.5"/>
        </svg>
      ),
      'skills': (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="2" width="12" height="12" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none"/>
          <circle cx="5" cy="6" r="0.5" fill="currentColor"/>
          <circle cx="8" cy="6" r="0.5" fill="currentColor"/>
          <circle cx="11" cy="6" r="0.5" fill="currentColor"/>
        </svg>
      ),
      'contact': (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="3" width="12" height="10" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none"/>
          <path d="M2 5l6 4 6-4" stroke="currentColor" strokeWidth="1.5" fill="none"/>
        </svg>
      )
    }
    return iconMap[windowId] || (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="12" height="12" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none"/>
        <line x1="2" y1="5" x2="14" y2="5" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    )
  }

  return (
    <div className="taskbar">
      <button 
        className="taskbar-start-button"
        onClick={(e) => {
          e.stopPropagation()
          if (onStartClick) onStartClick()
        }}
        type="button"
      >
        <svg className="start-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="4" width="16" height="2" rx="1" fill="currentColor"/>
          <rect x="2" y="9" width="16" height="2" rx="1" fill="currentColor"/>
          <rect x="2" y="14" width="16" height="2" rx="1" fill="currentColor"/>
        </svg>
      </button>
      <div className="taskbar-divider"></div>
      <div className="taskbar-windows">
        {openWindows.map(window => (
          <button
            key={window.id}
            className={`taskbar-window-button ${window.isMinimized ? 'minimized' : 'active'}`}
            onClick={() => {
              if (window.isMinimized) {
                onRestore(window.id)
              } else {
                onFocus(window.id)
              }
            }}
          >
            <span className="taskbar-icon">{getWindowIcon(window.id)}</span>
            <span className="taskbar-title">{window.title}</span>
          </button>
        ))}
      </div>
      <div className="taskbar-tray">
        <div className="tray-time">
          {new Date().toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: false 
          })}
        </div>
      </div>
    </div>
  )
}

export default Taskbar
