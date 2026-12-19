import z from "zod"

//1. basic validation
// export const signupSchema = z.object({
//     name: z.string().min(2, "Name must be atleast 2 characters"),
//     email: z.email("Invalid email"),
//     password: z.string().min(6, "Password must be atleast 6 characters")
// })

//2. Complex validation:
export const signupSchema = z.object({
    name: z.string().min(2, "Name must be atleast 2 characters").max(50, "Name must not exceed more than 50 characters").regex(/^[a-zA-Z\s]+$/, "Name can only contain letters and spaces"),
    email: z.email("Invalid email").refine((val) => val.endsWith("@gmail.com") || val.endsWith("@yahoo.com"), {
      message: "Only Gmail and Yahoo emails are allowed",
    }),
    password: z.string().min(8, "Password must be atleast 8 characters").max(20, "Password must not exceed more than 20 characters").regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(
      /[@$!%*?&]/,
      "Password must contain at least one special character (@$!%*?&)"
    ),


})