import { useState, useEffect, use } from 'react'
import './App.css'
import Startup from './Components/Startup'
import CustomText from './Components/CustomText'
import NavBar from './Components/NavBar'
import StarsBackground from './Components/StarsBackground'
import Home from './Components/Home'
import AboutMe from './Components/AboutMe'
import Contact from './Components/Contact'
import Galaxy from './Components/Galaxy'

function App() {

  const [showComponent, setShowComponent] = useState(false);
  const [animateText, setAnimateText] = useState(false);
  const [sliderDone, setSliderDone] = useState(false);
  const [animateNavBar, setAnimateNavBar] = useState(false);
  const [animateHome, setAnimateHome] = useState(false);
  
  useEffect(() => {
    if (sliderDone == true) { 
      const timer2 = setTimeout(() => {
        setShowComponent(true);
      }, 4000)
      const timer3 = setTimeout(() => {
        setAnimateNavBar(true);
        setAnimateHome(true);
      }, 4020)
    }
  }, [sliderDone])

  return (
      <>
        <div style={{ width: '100%', height: '100%', position: 'fixed', top: 0, left: 0, zIndex: 0 }}>
          <Galaxy />
        </div>
        <Startup setSliderDone={setSliderDone}/>
        {showComponent && <NavBar animateNavBar={animateNavBar} />}
        {showComponent && <Home animateHome={animateHome} />}
        {showComponent && <AboutMe />}
        {showComponent && <Contact />}
      </>
  )
}

export default App