import React from 'react'
import {prisma} from "../utils/db"

const Home = async () => {

  //3. Update the todo:

  async function updateTodo(formData: FormData) {
    "use server"
    const input = formData.get("input") as string;
    const inputId = formData.get("inputId") as string;

    await prisma.todo.update({
      where: {
        id: inputId
      },
      data: {
        input: input
      }
    })
  }

  //4. delete todo:
  async function deleteTodo(formData:FormData){
    "use server"

    const inputId = formData.get("inputId") as string;

    await prisma.todo.delete({
      where: {
        id: inputId
      }
    })

  }

  //2. Get the todo:
  const todos = await prisma.todo.findMany({
    select: {
      input: true,
      id: true
    }
  })

  console.log("Todos: ", todos)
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
       
       <div className='mt-8 space-y-4'>
        {
          todos.map((el) => {
            return (
              <form action={updateTodo} className="flex items-center justify-between space-x-4" key={el.id}>
                <input type="text" hidden name='inputId' value={el.id}/>
                <input type="text" name='input' defaultValue={el.input} className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
/>

                <div className='flex space-x-2'>
                  <button type='submit' className='bg-pink-500 text-white py-1.5 px-4 rounded-lg hover:bg-pink-600 transition duration-300'>Save</button>
                  <button className='bg-red-500 text-white py-1.5 px-4 rounded-lg hover:bg-red-600 transition duration-300' formAction={deleteTodo}>Delete</button>
                </div>
              </form>
            )
          })
        }
       </div>
     </div>
    </div>
  )
}

export default Home
