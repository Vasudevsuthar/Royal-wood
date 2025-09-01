import React from 'react'
import "./DesignCard.css"

const DesignCard = ({img, title, onClick}) => {
  return (
    <div className='design-card' onClick={onClick}>
      <img src={img} alt={title} />
      <p>{title}</p>
    </div>
  )
}

export default DesignCard