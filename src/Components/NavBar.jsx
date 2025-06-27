import React from "react";
import '../Styles/NavBar.css'

function NavBar({animateNavBar}) {
    return (
        <nav className={`navBar ${animateNavBar ? 'navBarAppear' : ''}`}>
                <ul>
                    <li>Home</li>
                    <li>About</li>
                    <li>Contact</li>
                </ul>
        </nav>
    )
   }
export default NavBar;