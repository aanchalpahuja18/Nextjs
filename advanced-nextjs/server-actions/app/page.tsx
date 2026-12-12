import React from 'react'
import {prisma} from "../utils/db"
import * as actions from "@/actions/todosActions"
import SaveButton from '@/components/SaveButton'

const Home = async () => {

  //2. Get the todo:
    const todos = await prisma.todo.findMany({
      select: {
        input: true,
        id: true
      },

      orderBy: {
        id: 'desc'
      }
    })

  return (
    <div className="h-screen w-screen bg-gray-100 flex items-center justify-center p-4">
     <div className="bg-white rounded-xl shadow-2xl p-8 ">
       <form className="flex flex-col gap-4" action={actions.createTodo}>
        <input type="text" name='input' placeholder='Add a new todo'  className="px-4 py-2 border-2 border-pink-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"/>
        <button type='submit' className="bg-pink-600 text-white py-2 rounded-lg hover:bg-pink-700 transition duration-300">Add todo</button>
       </form>
       
       <div className='mt-8 space-y-4'>
        {
          todos.map((el) => {
            return (
              <form action={actions.updateTodo} className="flex items-center justify-between space-x-4" key={el.id}>
                <input type="text" hidden name='inputId' value={el.id}/>
                <input type="text" name='input' defaultValue={el.input} className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
/>

                <div className='flex space-x-2'>
                  <SaveButton/>
                  <button className='bg-red-500 text-white py-1.5 px-4 rounded-lg hover:bg-red-600 transition duration-300' formAction={actions.deleteTodo}>Delete</button>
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
