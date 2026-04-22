import React from 'react'
import Data from '../Data'

const Bollywood = () => {

  const BollywoodData = Data.filter(
    (item) => item.category === "Bollywood"
  )

  return (
    <div>
      <h1>Bollywood</h1>

      {BollywoodData.map((item) => (
        <div key={item.id}>
          <h2>{item.title}</h2>
          <img src={item.img_url} alt={item.title} width="300" />
        </div>
      ))}

    </div>
  )
}

export default Bollywood