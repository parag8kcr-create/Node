import React from 'react'
import Data from '../Data'

const Fitness = () => {

  const FitnessData = Data.filter(
    (item) => item.category === "Fitness"
  )

  return (
    <div>
      <h1>Fitness</h1>

      {FitnessData.map((item) => (
        <div key={item.id}>
          <h2>{item.title}</h2>
          <img src={item.img_url} alt={item.title} width="300" />
        </div>
      ))}

    </div>
  )
}

export default Fitness