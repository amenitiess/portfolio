import React from "react";
import '../Styles/NavBar.css'

function NavBar({animateNavBar}) {
    return (
        <nav className={`navBar ${animateNavBar ? 'navBarAppear' : ''}`}>
            <div className="liContainer">
                <ul className="navBarItemsContainer">
                    <li><a href="#home">Home</a></li>
                    <li><a href="#aboutMe">About Me</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </div>
        </nav>
    )
   }
export default NavBar;