import React from 'react'

const page =  async ({params}: {params: {user: string}}) => {
    const {user} = await params
  return (
    <div>
      <h1>Info about {user}</h1>
      <p>Hello I'm {user}</p>
    </div>
  )
}

export default page
