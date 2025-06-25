import React, {useEffect} from "react";

import '../Styles/CustomText.css';

function CustomText({color, text, animate, direction}) {    return (
        <div>
            <div className={`customTextContainer textAppear${direction}Container`}>
                <p className={`customText ${animate ? `textAppear${direction}` : ''}`} style={{color: color}}>{text}</p>
            </div>
        </div>
    );
}

export default CustomText;
