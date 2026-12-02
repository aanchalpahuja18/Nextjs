import { NextRequest } from "next/server";
import { movies } from "./db";

//Simple get method
// export async function GET(){
//     return new Response("Hello World")
// }

// export async function GET() {
//     return Response.json(movies);
// }

export async function POST(req: Request) {
    let movie = await req.json();
    console.log("----------------", movie);

    movies.push(movie);

    return new Response(JSON.stringify(movie));
}


export async function GET(req: NextRequest){
    // console.log(req.nextUrl.searchParams);
    const searchParams = req.nextUrl.searchParams;
    const query = searchParams.get("query");

    const filteredMovie = query ? movies.filter((el) => el.name.toLowerCase().includes(query)) : movies;

    return Response.json(filteredMovie);
}