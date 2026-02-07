import Header from '../component/Head/Head'
import Banner from '../component/Banner/Banner'
import About from '../component/About/About'
import Schedule from '../component/Schedule/Schedule'
import Coach from '../component/Coach/Coach'
import Marquee from '../component/Marquee/Marquee'
import Price from '../component/Price/Price'
import Slider from '../component/Slider/Slider'
import Contacts from '../component/Contacts/Contacts'
import { initializeWorkouts } from '../utils/workoutData'
import { useEffect } from 'react'

function Home() {
  useEffect(() => {
    initializeWorkouts()
  }, [])

  return (
    <>
      <Header />
      <Banner />
      <About />
      <Schedule />
      <Coach/>
      <Marquee/>
      <Price/>
      <Slider/>
      <Contacts/>
    </>
  )
}

export default Home
