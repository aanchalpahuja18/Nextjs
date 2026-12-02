import { movies } from "./db";

//Simple get method
// export async function GET(){
//     return new Response("Hello World")
// }

export async function GET() {
    return Response.json(movies);
}