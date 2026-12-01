import React from 'react'

const Random = () => {
    if(2 < 5){
        throw new Error("Error in random page")
    }
  return (
    <div>
      This is a Random Page
    </div>
  )
}

export default Random
