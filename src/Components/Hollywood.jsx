import React from 'react'
import Data from '../Data'

const Hollywood = () => {

  const HollywoodData = Data.filter(
    (item) => item.category === "Hollywood"
  )

  return (
    <div>
      <h1>Hollywood</h1>

      {HollywoodData.map((item) => (
        <div key={item.id}>
          <h2>{item.title}</h2>
          <img src={item.img_url} alt={item.title} width="300" />
        </div>
      ))}

    </div>
  )
}

export default Hollywood