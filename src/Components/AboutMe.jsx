import React, {useEffect} from "react";
import '../Styles/AboutMe.css'
import CustomText from "./CustomText";

function AboutMe() {
    return (
        <section id='aboutMe'>
            <CustomText color={'white'} text={'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Laboriosam quas harum placeat natus maiores! Rem recusandae commodi, illo eos necessitatibus eum quos ducimus porro dolore facilis doloribus fugit obcaecati dignissimos?'} animate={true} direction={'Left'}/>
            <CustomText color={'white'} text={'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Laboriosam quas harum placeat natus maiores! Rem recusandae commodi, illo eos necessitatibus eum quos ducimus porro dolore facilis doloribus fugit obcaecati dignissimos?'} animate={true} direction={'Right'}/>
        </section>
    )
}
export default AboutMe; 