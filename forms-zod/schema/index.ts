import z from "zod"

//1. basic validation
export const signupSchema = z.object({
    name: z.string().min(2, "Name must be atleast 2 characters"),
    email: z.email("Invalid email"),
    password: z.string().min(6, "Password must be atleast 6 characters")
})