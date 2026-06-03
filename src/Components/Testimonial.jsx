import React from 'react'
import { FaStar } from "react-icons/fa";
import profileImg from '../assets/john-doe-image.png'

const Testimonial = () => {
  return (
    <div className='work-section-container' id='testimonial'>
      <div className="work-section-top">
        <p className="primary-subheading">Testimonials</p>
        <h2 className="primary-heading">What Our Customers Say</h2>
        <p className="primary-text">Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, eaque.</p>
      </div>

      <div>
        <div className="testimonials-section-bottom">
          <img src={profileImg} alt="John Doe" />
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat veniam magni harum reiciendis error aperiam dolorem in earum,</p>
          <div className="testimonials-star">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
          </div>
          <h2>John Doe</h2>
        </div>
      </div>
    </div>
  )
}

export default Testimonial