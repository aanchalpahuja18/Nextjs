import React from 'react'
import {prisma} from "../utils/db"

const Home = () => {
  //1. Create Todo:

  async function createTodo(formData:FormData) {
    "use server"
    const input = formData.get("input") as string;

    console.log("--------------", input);

    await prisma.todo.create({
      data: {
        input: input
      }
    })

  }
  return (
    <div className="h-screen w-screen bg-gray-100 flex items-center justify-center p-4">
     <div className="bg-white rounded-xl shadow-2xl p-8 ">
       <form className="flex flex-col gap-4" action={createTodo}>
        <input type="text" name='input' placeholder='Add a new todo'  className="px-4 py-2 border-2 border-pink-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"/>
        <button type='submit' className="bg-pink-600 text-white py-2 rounded-lg hover:bg-pink-700 transition duration-300">Add todo</button>
       </form>
     </div>
    </div>
  )
}

export default Home
