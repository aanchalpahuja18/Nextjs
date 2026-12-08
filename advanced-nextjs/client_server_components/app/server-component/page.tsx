import React from 'react'

import {add, subtract} from "@/utils/index"

const ServerComponent = () => {

    const result1 = add(1, 2);
    console.log(result1);
    const result2 = subtract(1,2 );
    console.log(result2)
  return (
    <div>
      Server Component
    </div>
  )
}

export default ServerComponent
