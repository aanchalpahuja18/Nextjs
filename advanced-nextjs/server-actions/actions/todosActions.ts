"use server"
import {prisma} from "../utils/db"


//1. Create Todo:

 export async function createTodo(formData:FormData) {

    const input = formData.get("input") as string;

    console.log("--------------", input);

    await prisma.todo.create({
      data: {
        input: input
      }
    })

  }
    

     //3. Update the todo:
    
      export async function updateTodo(formData: FormData) {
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
  export async function deleteTodo(formData:FormData){

    const inputId = formData.get("inputId") as string;

    await prisma.todo.delete({
      where: {
        id: inputId
      }
    })

  }