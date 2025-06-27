import { useState, useEffect, use } from 'react'
import './App.css'
import Startup from './Components/Startup'
import CustomText from './Components/CustomText'
import NavBar from './Components/NavBar'
import StarsBackground from './Components/StarsBackground'

function App() {

  const [showComponent, setShowComponent] = useState(false);
  const [animateText, setAnimateText] = useState(false);
  const [sliderDone, setSliderDone] = useState(false);
  const [animateNavBar, setAnimateNavBar] = useState(false);
  
  useEffect(() => {
    if (sliderDone == true) { 
      const timer1 = setTimeout(() => {
        document.body.classList.add('scrollEnable')
        document.documentElement.classList.add('scrollEnable')
      }, 4000);
      const timer2 = setTimeout(() => {
        setShowComponent(true);
      }, 4000)
      const timer3 = setTimeout(() => {
        setAnimateText(true);
        setAnimateNavBar(true);
      }, 4020)
    }
  }, [sliderDone])

  return (
      <div>
        <StarsBackground />
        {showComponent && <NavBar animateNavBar={animateNavBar} />}
        <Startup setSliderDone={setSliderDone}/>
        {showComponent && <CustomText text={"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."} color={'white'} animate={animateText} direction={'Left'} />}
        {showComponent && <CustomText text={"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."} color={'white'} animate={animateText} direction={'Right'} />}
      </div>
  )
}

export default App