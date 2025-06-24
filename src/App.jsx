import { useState, useEffect, use } from 'react'
import './App.css'
import Startup from './Components/startup'
import CustomText from './Components/CustomText'

function App() {

  const [showText, setShowText] = useState(false);
  const [animateText, setAnimateText] = useState(false);
  
  useEffect(() => {
    const handleStart = (event) => {
      if (event.code === "Space") {
        const timer1 = setTimeout(() => setShowText(true), 5000);
        const timer2 = setTimeout(() => setAnimateText(true), 5010);
      }
    };
    window.addEventListener('keydown', handleStart);
    return () => {
      window.removeEventListener('keydown', handleStart);
    };
  }, []);

  return (
      <div>
        <Startup />
        {showText && <CustomText text={'Give me sirens and a cyclops, Give me giants and a hydra'} color={'cyan'} animate={animateText} />}
      </div>
  )
}

export default App