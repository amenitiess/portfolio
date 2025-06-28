import React, { useEffect, useState } from "react";
import '../Styles/Startup.css';

function Startup({setSliderDone}) {
    let flag = true;
    useEffect(() => {
        const handleStart = (event) => {
            if (event.code === "KeyE" && flag == true) {
                flag = false;
                const words = document.querySelector('.words');
                words.style.display = 'none';
                const orbits = document.querySelectorAll('.orbit');
                orbits.forEach((orbit, index) => {
                    const style = window.getComputedStyle(orbit);
                    let duration = 500 + (index * 200) + "ms";
                    const matrix = new DOMMatrixReadOnly(style.transform);
                    const currentRotation = Math.round(Math.atan2(matrix.b, matrix.a) * (180 / Math.PI));
                    orbit.style.animation = 'none';
                    orbit.style.transform = `translate(-50%, -50%) rotate(${currentRotation}deg)`;
                    void orbit.offsetHeight;
                    orbit.style.transition = `transform ${duration} ease-in-out`;
                    orbit.style.transform = `translate(-50%, -50%) rotate(0deg)`;
                });
                setTimeout(() => {
                    setShowSlider(true);
                }, 2100);
            }
        };
        window.addEventListener('keydown', handleStart);
        return () => {
            window.removeEventListener('keydown', handleStart);
        };
    }, []);

    const [showSlider, setShowSlider] = useState(false);
    const [sliderValue, setSliderValue] = useState(0);
    useEffect(() => {
        const planets = document.querySelectorAll('.planet');
        let planetSliderPosition = (sliderValue * 50);
        planets.forEach((planet) => {
            planet.style.top = planetSliderPosition + '%';
            planet.style.left = planetSliderPosition + '%';
        })
        if (sliderValue == 1) {
            setTimeout(() => {
                planets.forEach((planet) => {
                    planet.style.opacity = 0;
                });
            }, 1000);
            const sun = document.querySelector('.sun');
            const logo = document.querySelector('.logo');
            const swirl = document.querySelector('.swirl');
            sun.classList.add('black-hole');
            swirl.classList.add('appear');
            logo.style.animation = 'shrink 1s ease-in-out forwards';
            logo.style.animationDelay = '4s';
            setSliderDone(true);
        }
    }, [sliderValue]);
    const handleSliderChange = (event) => {
        setSliderValue(event.target.value);
        if (event.target.value == 1) {
            setShowSlider(false);
        }
        
    }
    const handleSliderClick = (event) => {
        if (event.type === 'mouseup' && sliderValue < 1) {
            setSliderValue(0);
        }
    }

    

    return (
            <div className="logo">
                <div className="sun">
                    <img className= "swirl" src="swirl.png" />
                </div>
                <div className="mercury-orbit orbit">
                    <div className="mercury planet"></div>
                </div>
                <div className="venus-orbit orbit">
                    <div className="venus planet"></div>
                </div>
                <div className="earth-orbit orbit">
                    <div className="earth planet"></div>
                </div>
                <div className="mars-orbit orbit">
                    <div className="mars planet"></div>
                </div>
                <div className="jupiter-orbit orbit">
                    <div className="jupiter planet"></div>
                </div>
                <div className="saturn-orbit orbit">
                    <div className="saturn planet"></div>
                </div>
                <div className="uranus-orbit orbit">
                    <div className="uranus planet"></div>
                </div>
                <div className="neptune-orbit orbit">
                    <div className="neptune planet"></div>
                </div>
                <p className="words">Press E!</p>
                {showSlider && <input type='range' min='0' max='1' step='0.01' value={sliderValue} className="slider" onChange={handleSliderChange} onMouseUp={handleSliderClick} />}
            </div>
    )
}
export default Startup;
