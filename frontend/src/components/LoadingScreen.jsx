import { useState, useEffect } from 'react'
import './LoadingScreen.css'

const LoadingScreen = () => {
  const [dots, setDots] = useState('')

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => {
        if (prev === '...') return ''
        return prev + '.'
      })
    }, 500)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="loading-screen">
      <div className="loading-content">
        <div className="loading-icon">👤</div>
        <div className="loading-text">
          <p>Welcome to my portfolio website</p>
          <p>For a better experience use the desktop version</p>
        </div>
        
        <div className="loading-info">
          <div className="info-row">
            <span className="info-label">File :</span>
            <span className="info-value">Portfolio Website</span>
          </div>
          <div className="info-row">
            <span className="info-label">Built with :</span>
            <span className="info-value">React + Vite</span>
          </div>
          <div className="info-row">
            <span className="info-label">Loading{dots}</span>
          </div>
        </div>

        <div className="loading-instructions">
          <p>Press <strong>Enter</strong> to load the website</p>
        </div>

        <div className="loading-logo">
          <div className="logo-graphic">N404</div>
          <div className="logo-star">★</div>
        </div>
      </div>
    </div>
  )
}

export default LoadingScreen

