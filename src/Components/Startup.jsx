import React, { useEffect } from "react";
import '../Styles/Startup.css';

function Startup() {
    useEffect(() => {
        const handleStart = (event) => {
            if (event.code === "Space") {
                const words = document.querySelector('.words');
                words.style.display = 'none';
                const orbits = document.querySelectorAll('.orbit');
                const sun = document.querySelector('.sun');
                const logo = document.querySelector('.logo');
                const swirl = document.querySelector('.swirl');
                swirl.classList.add('appear')
                logo.style.animation = 'shrink 1s ease-in-out forwards';
                logo.style.animationDelay = '5s';
                sun.classList.add('black-hole');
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
            }
        };
        window.addEventListener('keydown', handleStart);
        return () => {
            window.removeEventListener('keydown', handleStart);
        };
    }, []);

    return (
        <div className="logo">
            <div className="sun">
                <img className= "swirl" src="swirl.png" />
            </div>
            <div className="mercury-orbit orbit">
                <div className="mercury"></div>
            </div>
            <div className="venus-orbit orbit">
                <div className="venus"></div>
            </div>
            <div className="earth-orbit orbit">
                <div className="earth"></div>
            </div>
            <div className="mars-orbit orbit">
                <div className="mars"></div>
            </div>
            <div className="jupiter-orbit orbit">
                <div className="jupiter"></div>
            </div>
            <div className="saturn-orbit orbit">
                <div className="saturn"></div>
            </div>
            <div className="uranus-orbit orbit">
                <div className="uranus"></div>
            </div>
            <div className="neptune-orbit orbit">
                <div className="neptune"></div>
            </div>
            <p className="words">Press Space!</p>
        </div>
    )
}
export default Startup;
