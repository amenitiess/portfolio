import React from "react";
import CustomText from "./CustomText";
import '../Styles/Home.css'

function Home({animateHome}) {
    return(
        <section id="home">
            <div className={`projects-container ${animateHome ? 'projects-appear' : ''}`}>
                <h1>Projects</h1>
                <div className="list-container">
                    <ul className="projects">
                        <li>Projects</li>
                        <li>Projects</li>
                        <li>Projects</li>
                        <li>Projects</li>
                        <li>Projects</li>
                        <li>Projects</li>
                        <li>Projects</li>
                        <li>Projects</li>
                    </ul>
                </div>
            </div>
            <div className={`skills-container ${animateHome ? 'skills-appear' : ''}`}>
                <h1>Skills</h1>
                <div className="list-container">
                    <ul className="skills">
                        <li>Skills</li>
                        <li>Skills</li>
                        <li>Skills</li>
                        <li>Skills</li>
                        <li>Skills</li>
                        <li>Skills</li>
                        <li>Skills</li>
                        <li>Skills</li>
                    </ul>
                </div>
            </div>
        </section>
    )
};
export default Home;