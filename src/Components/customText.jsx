import React, {useEffect} from "react";

import '../Styles/CustomText.css';

function CustomText({color, text, animate}) {    return (
        <div>
            <div className="customTextContainer">
                <p className={`customText ${animate ? 'textAppear' : ''}`} style={{color: color}}>{text}</p>
            </div>
        </div>
    );
}

export default CustomText;