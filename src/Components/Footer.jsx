import React from 'react'
import { FaTwitter } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import logo from '../assets/Logo.svg'




const Footer = () => {
  return (
   <div className="footer-section-wrapper">
    <div className="footer-section-one">
      <div className="footer-logo"> 
        <img src={logo} alt="Logo" />
      </div>

      <div className="footer-icons"></div>
        <FaTwitter />
        <FaLinkedin />
        <FaYoutube />
        <FaFacebook />
    </div>

    <div className="footer-section-two">
      <div className="footer-section-col">
        <span>Quality</span>
        <span>Help</span>
        <span>Share</span>
        <span>Carriers</span>
        <span>Testimonials</span>
        <span>Work</span>
      </div>
      <div className="footer-section-col">
        <span>244-5333-8222</span>
        <span>hello@food.com</span>
        <span>press@food.com</span>
        <span>contact@food.com</span>
      </div>

      <div className="footer-section-col"></div>
          <span>Terms of conditions</span>
          <span>Privacy policy</span>
    </div>

   </div>
  )
}

export default Footer



