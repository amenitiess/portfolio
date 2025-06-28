import React from "react";
import '../Styles/NavBar.css'

function NavBar({animateNavBar}) {
    return (
        <nav className={`navBar ${animateNavBar ? 'navBarAppear' : ''}`}>
            <div className="liContainer">
                <ul>
                    <li>Home</li>
                    <li>About</li>
                    <li>Contact</li>
                </ul>
            </div>
        </nav>
    )
   }
export default NavBar;