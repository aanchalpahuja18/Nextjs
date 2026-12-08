"use client"
import React, { useEffect, useState } from 'react'

const Movies = () => {
    const [name, setName] = useState("");

    useEffect(() => {

    }, [])
    console.log("This message is coming from the client component")
  return (
    <div onClick={() => console.log("Div clicked")}>
        Movies
    </div>
  )
}

export default Movies