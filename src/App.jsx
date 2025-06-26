import { useState, useEffect, use } from 'react'
import './App.css'
import Startup from './Components/Startup'
import CustomText from './Components/CustomText'

function App() {

  const [showText, setShowText] = useState(false);
  const [animateText, setAnimateText] = useState(false);
  const [sliderDone, setSliderDone] = useState(false);
  
  useEffect(() => {
    if (sliderDone == true) { 
      const timer1 = setTimeout(() => {
        document.body.classList.add('scrollEnable')
        document.documentElement.classList.add('scrollEnable')
      }, 4000);
      const timer2 = setTimeout(() => {
        setShowText(true);
      }, 4000)
      const timer3 = setTimeout(() => {
        setAnimateText(true);
      }, 4020)
    }
  }, [sliderDone])

  return (
      <div>
        <Startup setSliderDone={setSliderDone}/>
        {showText && <CustomText text={"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."} color={'white'} animate={animateText} direction={'Left'} />}
        {showText && <CustomText text={"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."} color={'white'} animate={animateText} direction={'Right'} />}
      </div>
  )
}

export default App