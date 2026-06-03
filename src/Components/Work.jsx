import React from 'react'
import meals from '../assets/pick-meals-image.png'
import delivery from '../assets/delivery-image.png'
import choose from '../assets/choose-image.png'


const Work = () => {

    let workInfo= [{
      iamge : meals,
      title : "pick Meals",
      text : "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, eaque."
    },
    {
      iamge : choose,
      title : "choose a dish",
      text : "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, eaque."
    },
    {
      iamge : delivery, 
      title : "fast delivery",
      text : "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, eaque."
    }
  ]

   

  return (
    <div className='work-section-container'   id='work'>
      <div className="work-section-top">
        <p className="primary-subheading">work</p>
        <h2 className="primary-heading">how it works</h2>
        <p className="primary-text">Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, eaque.</p>
      </div>

      <div className="work-section-bottom">

        {workInfo.map((data) => {
          return (
            <div className="work-section-info">
              <img src={data.iamge}  />
              <h1>{data.title}</h1>
              <p>{data.text}</p>
            </div>
          )
        })}
      </div>

    </div>
  )
}

export default Work
