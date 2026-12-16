//1. Importing zod:
import { z} from "zod"

//2. Creating zod schema / shape of my data:

const userSchema = z.object({
  name: z.string(),
  age: z.number(),
  email: z.email(),
})


//3. Creating actual data:

const userData = {
  name: "Aanchal", 
  age: 23,
  email: "aanchalpahuja34@gmail.com"
}

//4. Ask zod to validate our data
const validUser = userSchema.parse(userData)
console.log(validUser)

const validUser2 = userSchema.safeParse({
  name: "Parv",
  age: 19,
  email: "test@gmail.com"
})
console.log(validUser2)

if(!validUser2.success){
  console.log(validUser2.error.format())
}