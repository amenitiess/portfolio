import { useState, useEffect, use } from 'react'
import './App.css'
import Startup from './Components/Startup'
import CustomText from './Components/CustomText'

function App() {

  const [showText, setShowText] = useState(false);
  const [animateText, setAnimateText] = useState(false);
  const [sliderDone, setSliderDone] = useState(false);
  
  useEffect(() => {
    const handleStart = (event) => {
      if (event.code === "KeyE") {
        const timer1 = setTimeout(() => {
          document.body.classList.add('scrollEnable')
          document.documentElement.classList.add('scrollEnable')
        }, 5000);
      }
    };
    window.addEventListener('keydown', handleStart);
    return () => {
      window.removeEventListener('keydown', handleStart);
    };
  }, []);
  useEffect(() => {
    if (sliderDone == true) { 
      const timer2 = setTimeout(() => {
        setShowText(true);
      }, 5000)
      const timer3 = setTimeout(() => {
        setAnimateText(true);
      }, 5020)
    }
  }, [sliderDone])

  return (
      <div>
        <Startup setSliderDone={setSliderDone}/>
        {showText && <CustomText text={"For 9 days I've stayed wide awake tryna make it home with no storm or tidal wave, I remain unopposed the bag is still closed and im getting closer to you..."} color={'white'} animate={animateText} direction={'Left'} />}
        {showText && <CustomText text={"I can't wait to make some new memories... Time for me to be the father I never was. Why are my eyes and my heart and my soul so heavy?"} color={'white'} animate={animateText} direction={'Right'} />}
      </div>
  )
}

export default App