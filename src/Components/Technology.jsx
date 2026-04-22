import React from 'react'
import Data from '../Data'

const Technology = () => {

  const TechData = Data.filter(
    (item) => item.category === "Technology"
  )

  return (
    <div>
      <h1>Technology</h1>

      {TechData.map((item) => (
        <div key={item.id}>
          <h2>{item.title}</h2>
          <img src={item.img_url} alt={item.title} width="300" />
        </div>
      ))}

    </div>
  )
}

export default Technology