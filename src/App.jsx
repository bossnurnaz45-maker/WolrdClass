import { useState, useEffect } from 'react'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from './store/store'
import Home from './Home/Home'
import Login from './component/Login/Login'
import Register from './component/Register/Register'
import PersonalCabinet from './component/PersonalCabinet/PersonalCabinet'
import Schedule from './component/Schedule/Schedule'
import SplashScreen from './component/SplashScreen/SplashScreen'

function App() {
  const [showSplash, setShowSplash] = useState(true)

  useEffect(() => {
    
    const splashShown = sessionStorage.getItem('splashShown')
    if (splashShown) {
      setShowSplash(false)
    }
  }, [])

  const handleSplashFinish = () => {
    setShowSplash(false)
    sessionStorage.setItem('splashShown', 'true')
  }

  return (
    <Provider store={store}>
      {showSplash && <SplashScreen onFinish={handleSplashFinish} />}
      <Router>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register/>}/>
          <Route path='/dashboard' element={<PersonalCabinet />} />
          <Route path='/schedule' element={<Schedule />} />
        </Routes>
      </Router>
    </Provider>
  )
}

export default App

