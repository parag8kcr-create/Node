import React from 'react'
import Data from '../Data'

const Food = () => {

  const FoodData = Data.filter(
    (item) => item.category === "Food"
  )

  return (
    <div>
      <h1>Food</h1>

      {FoodData.map((item) => (
        <div key={item.id}>
          <h2>{item.title}</h2>
          <img src={item.img_url} alt={item.title} width="300" />
        </div>
      ))}

    </div>
  )
}

export default Food