import React, { useState } from 'react'
import Navbar from './Navbar'
import banner_background from '../assets/home-banner-background.png'
import banner_image from '../assets/home-banner-image.png'
import { FaArrowRight } from "react-icons/fa";



const Home = () => {
    
  return (
    <div className='home-container' id='home' >
        <Navbar/>
        <div className='home-banner-container'>
            <div className='home-banner-image-container'>
                <img src={banner_background} alt="" />
            </div>

            <div className='home-text-section'>
                <h1 className='primary-heading'>
                    Your Favourite Food Delivered Hot & Fresh
                </h1>
                <p className='primary-text'>
                    Healthy swithcer chefs do all the perp and work , like peeding , chopping & marinating, so you can cook a fresh food.
                </p>
                <button className='secondary-button'>  order now
                    <FaArrowRight />

                </button>
            </div>

            <div>
                <img  className='home-image-section'
                src={banner_image} alt=""  />
            </div>
        </div>
    </div>
  )
}

export default Home
