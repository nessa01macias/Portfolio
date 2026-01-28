import { useState, useEffect } from 'react'
import LoadingScreen from './components/LoadingScreen'
import Desktop from './components/Desktop'
import './App.css'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Show loading screen for 3 seconds
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="app">
      {isLoading ? <LoadingScreen /> : <Desktop />}
    </div>
  )
}

export default App

