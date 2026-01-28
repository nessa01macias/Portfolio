import { useState, useRef, useEffect } from 'react'
import './Window.css'

const Window = ({
  id,
  title,
  zIndex,
  position,
  size,
  onClose,
  onMinimize,
  onFocus,
  onMove,
  onResize,
  children
}) => {
  const [isDragging, setIsDragging] = useState(false)
  const [isResizing, setIsResizing] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const windowRef = useRef(null)

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (isDragging) {
        const newX = e.clientX - dragStart.x
        const newY = e.clientY - dragStart.y
        onMove(id, { x: Math.max(0, newX), y: Math.max(0, newY) })
      } else if (isResizing) {
        const newWidth = Math.max(300, e.clientX - position.x)
        const newHeight = Math.max(200, e.clientY - position.y)
        onResize(id, { width: newWidth, height: newHeight })
      }
    }

    const handleMouseUp = () => {
      setIsDragging(false)
      setIsResizing(false)
    }

    if (isDragging || isResizing) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isDragging, isResizing, dragStart, position, id, onMove, onResize])

  const handleTitleMouseDown = (e) => {
    if (e.button === 0) {
      setIsDragging(true)
      setDragStart({
        x: e.clientX - position.x,
        y: e.clientY - position.y
      })
      onFocus()
    }
  }

  const handleResizeMouseDown = (e) => {
    e.stopPropagation()
    setIsResizing(true)
    onFocus()
  }

  const handleClose = (e) => {
    e.stopPropagation()
    onClose()
  }

  const handleMinimize = (e) => {
    e.stopPropagation()
    onMinimize()
  }

  return (
    <div
      ref={windowRef}
      className="window"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: `${size.width}px`,
        height: `${size.height}px`,
        zIndex: zIndex
      }}
      onClick={(e) => {
        if (e.target === windowRef.current || windowRef.current.contains(e.target)) {
          onFocus()
        }
      }}
    >
      <div className="window-titlebar" onMouseDown={handleTitleMouseDown}>
        <svg className="window-title-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="2" width="12" height="12" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none"/>
          <line x1="2" y1="5" x2="14" y2="5" stroke="currentColor" strokeWidth="1.5"/>
        </svg>
        <div className="window-title-text">{title}</div>
        <div className="window-titlebar-buttons">
          <button className="window-button minimize" onClick={handleMinimize} title="Minimize">
          </button>
          <button className="window-button close" onClick={handleClose} title="Close">
          </button>
        </div>
      </div>
      <div className="window-content">
        {children}
      </div>
      <div
        className="window-resize-handle"
        onMouseDown={handleResizeMouseDown}
      />
    </div>
  )
}

export default Window
