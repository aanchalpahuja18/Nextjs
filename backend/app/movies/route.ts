import { movies } from "./db";

//Simple get method
// export async function GET(){
//     return new Response("Hello World")
// }

export async function GET() {
    return Response.json(movies);
}

export async function POST(req: Request) {
    let movie = await req.json();
    console.log("----------------", movie);

    movies.push(movie);

    return new Response(JSON.stringify(movie));
}