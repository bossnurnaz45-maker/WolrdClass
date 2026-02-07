import { useEffect, useState } from 'react'
import './SplashScreen.css'

const SplashScreen = ({ onFinish }) => {
  const [currentColorIndex, setCurrentColorIndex] = useState(0)

  const colors = [
    '#0a0e27', // Темно-синий
    '#1a1a2e', // Темно-серый
    '#16213e', // Темно-синий 2
    '#0f3460', // Синий
    '#1a237e', // Индиго
    '#0d1b2a', // Почти черный
    '#1b263b', // Темно-синий 3
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentColorIndex((prev) => (prev + 1) % colors.length)
    }, 3000) // Меняем цвет каждые 3 секунды

    return () => clearInterval(interval)
  }, [colors.length])

  useEffect(() => {
    const timer = setTimeout(() => {
      if (onFinish) {
        onFinish()
      }
    }, 3000) // Показываем splash screen 3 секунды

    return () => clearTimeout(timer)
  }, [onFinish])

  return (
    <div 
      className="splash-screen"
      style={{
        background: `linear-gradient(135deg, ${colors[currentColorIndex]} 0%, ${colors[(currentColorIndex + 1) % colors.length]} 100%)`
      }}
    >
      <div className="splash-content">
        <h1 className="splash-title">INJOY</h1>
        <div className="splash-divider"></div>
        <p className="splash-subtitle">FROM INJOY</p>
      </div>
    </div>
  )
}

export default SplashScreen

