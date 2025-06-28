import { useState, useEffect, use } from 'react'
import './App.css'
import Startup from './Components/Startup'
import CustomText from './Components/CustomText'
import NavBar from './Components/NavBar'
import StarsBackground from './Components/StarsBackground'
import Home from './Components/Home'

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
      <div>
        <StarsBackground />
        {showComponent && <Home animateHome={animateHome} />}
        {showComponent && <NavBar animateNavBar={animateNavBar} />}
        <Startup setSliderDone={setSliderDone}/>
      </div>
  )
}

export default App