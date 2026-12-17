// //1. Importing zod:
// import { z} from "zod"

// //2. Creating zod schema / shape of my data:

// const userSchema = z.object({
//   name: z.string(),
//   age: z.number(),
//   email: z.email(),
// })


// //3. Creating actual data:

// const userData = {
//   name: "Aanchal", 
//   age: 23,
//   email: "aanchalpahuja34@gmail.com"
// }

// //4. Ask zod to validate our data
// const validUser = userSchema.parse(userData)
// console.log(validUser)

// const validUser2 = userSchema.safeParse({
//   name: "Parv",
//   age: 19,
//   email: "test@gmail.com"
// })
// console.log(validUser2)

// if(!validUser2.success){
//   console.log(validUser2.error.format())
// }

//Optional and Default values in ZOD:

// import {z} from "zod";

// const userSchema = z.object({
//   name: z.string(),
//   age: z.number().optional(),
//   country: z.string().default("India")
// })

// const user = {
//   name: "Aanchal",
//   age: 23,
//   country: "UK"
// }

// console.log(userSchema.parse(user))


//Nested objects in ZOD: 


//Arrays in ZOD: 

// import z from "zod"

// const hobbies = z.array(z.string());

// const userHobbies = ["reading", "cooking", "coding"]

// console.log(hobbies.parse(userHobbies))

//Enums in ZOD:

// import z from "zod";

// const roles = z.enum(["admin", "user", "guest"]);
// const user = "admin";

// console.log(roles.parse(user))

//zod infers TS:

import z from "zod";

const userSchema = z.object({
  name: z.string(),
  age: z.number(),
  email: z.email()
})

type User = z.infer<typeof userSchema>

const validUser: User = {
  name: "Aanchal",
  age: 23,
  email: "aanchalpahuja34@gmail.com"
}

try {
  const parsedUser = userSchema.parse(validUser)
  console.log("Valid user", parsedUser)
} catch (error) {
  console.error("Error", error)
}