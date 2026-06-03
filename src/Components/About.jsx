import React from 'react'
import backgroundimage from '../assets/about-background.png'
import dish from '../assets/about-background-image.png'
import { FaPlay } from "react-icons/fa";

const About = () => {
  return (
    <div className='about-section-container' id='about'>  {/* Fixed: changed 'classname' to 'className' */}
      <div className="about-background-image-container">
        <img src={backgroundimage} alt="" />
      </div>

      <div className="about-section-image-container">
        <img src={dish} alt="" />
      </div>

      <div className="about-section-text-container">
        <p className="primary-subheading">About</p>

        <h1 className="primary-heading">
          Food Is An Important Part of A Balanced diet
        </h1>

        <p className="primary-text">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus, quo itaque nesciunt accusamus est voluptate harum officiis? Iusto vel similique deserunt
        </p>

        <p className="primary-text">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus, quo itaque nesciunt accusamus est voluptate harum officiis? Iusto vel similique deserunt
        </p>

        <div className="about-button-container">
          <button className="secondary-button">Learn More</button>
          <button className="watch-video"> 
            <FaPlay />
            Watch Video
          </button>
        </div>
      </div>
    </div>
  )
}

export default About