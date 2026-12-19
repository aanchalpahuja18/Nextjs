"use server"

import z from "zod"
import { signupSchema } from "@/schema";

export async function createUser(values: z.infer<typeof signupSchema>){
    const result = signupSchema.safeParse(values)  

    if(!result.success){
        return {status: "error", message: result.error.message}
    }

    console.log(values.email);
    console.log(values.name);
    console.log(values.password)

    return {status: "success", message: "User created successfully"}
}