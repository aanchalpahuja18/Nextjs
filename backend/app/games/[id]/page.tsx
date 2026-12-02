import React from 'react'


export async function generateMetadata({params}: {params: {id: string}}){
    const {id} = await params;

    return {
        title: `Game: ${id}`
    }
}

const Game = async ({params}: {params: {id: string}}) => {
    const {id} = await params;
  return (
    <div>
      <h1>Game: {id}</h1>
    </div>
  )
}

export default Game
