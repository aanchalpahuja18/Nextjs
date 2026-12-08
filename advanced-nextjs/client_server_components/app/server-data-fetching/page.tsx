import React from 'react'

const Server = async () => {

    type Todos = {
        userId: number,
        id: number,
        title: string,
        completed: boolean
    }

    const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    const data: Todos= await response.json();
    console.log("User data: ", data);

    // if(2 < 5){
    //     throw new Error("Some error occured")
    // }
  return (
    <div>
      <h1>Todo: </h1>
      <p>{data.title}</p>
      <p>{data.completed ? "Completed" : "Not completed"}</p>
    </div>
  )
}

export default Server
