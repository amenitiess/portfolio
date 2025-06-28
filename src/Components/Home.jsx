import React from "react";
import CustomText from "./CustomText";
import '../Styles/Home.css'

function Home({animateHome}) {
    return(
        <div>
            <div className={`projects-container ${animateHome ? 'projects-appear' : ''}`}>
                <h1>Projects</h1>
                <div className="list-container">
                    <ul className="projects">
                        <li>Portfolio</li>
                    </ul>
                </div>
            </div>
            <div className={`skills-container ${animateHome ? 'skills-appear' : ''}`}>
                <h1>Skills</h1>
                <div className="list-container">
                    <ul className="skills">
                        <li>Javascript</li>
                        <li>Html</li>
                        <li>Css</li>
                        <li>React</li>
                    </ul>
                </div>
            </div>
        </div>
    )
};
export default Home;