import './StartMenu.css'

const StartMenu = ({ isOpen, onClose, desktopIcons, onIconClick }) => {
  if (!isOpen) return null

  return (
    <>
      <div className="start-menu-overlay" onClick={onClose} />
      <div className="start-menu">
        <div className="start-menu-search">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="7" cy="7" r="4" stroke="currentColor" strokeWidth="1.5" fill="none"/>
            <path d="M10 10l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <input type="text" placeholder="Type here to search" className="start-menu-search-input" />
        </div>
        
        <div className="start-menu-pinned">
          <div className="start-menu-section-header">
            <span>Pinned</span>
            <button className="start-menu-all-apps">All Apps &gt;</button>
          </div>
          <div className="start-menu-grid">
            {desktopIcons.map(icon => (
              <button
                key={icon.id}
                className="start-menu-item"
                onClick={() => {
                  onIconClick(icon.id, icon.title)
                  onClose()
                }}
              >
                <div className="start-menu-item-icon">{icon.icon}</div>
                <span className="start-menu-item-label">{icon.title}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="start-menu-footer">
          <div className="start-menu-user">
            <div className="start-menu-user-avatar">👤</div>
            <span>Melany Macías</span>
          </div>
          <button className="start-menu-power" title="Power">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 3v7M10 10a5 5 0 1 0 0 10 5 5 0 0 0 0-10z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
            </svg>
          </button>
        </div>
      </div>
    </>
  )
}

export default StartMenu

