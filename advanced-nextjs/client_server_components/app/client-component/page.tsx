"use client"
import React from 'react'
import {add, subtract } from "@/utils/index"

const ClientComponent = () => {

    const result1 = add(1, 2);
        console.log(result1);
        const result2 = subtract(1,2 );
        console.log(result2)
  return (
    <div>
      Client Component 
    </div>
  )
}

export default ClientComponent
