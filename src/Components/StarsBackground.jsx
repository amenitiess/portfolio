import React from "react";
import '../Styles/StarsBackground.css'

function StarsBackground() {
    return (
        <video autoPlay loop muted playsInline className="starsBg">
            <source src="starsbg.mp4" type="video/mp4" />
        </video>
    );
}

export default StarsBackground;