import { movies } from "../db";

export async function GET(_req: Request, {params}: {params: {id: string}}){
    const {id} = await params;

    let movie = movies.find((el) => el.id === Number(id));

    return movie ? new Response(JSON.stringify(movie)) : new Response("Movie not found", {status: 404}); 
}


export async function PATCH(req: Request, {params}: {params: {id: string}}){
    const {id} = await params;

    //Check if the movie exists or not?
    let movie = movies.find((el) => el.id === Number(id));

    if(!movie){
        return new Response("Movie not found", {status: 404});
    }

    let genre = movie.genre

    const body = await req.json();

    // const updatedTitle = body.name ? (movie.name = body.name) : movie.name;

    // const updatedRating = body.rating ? (movie.ratings = body.rating) : movie.ratings;
    let movieIndex = movies.findIndex((el) => el.id === Number(id));

    movies[movieIndex] = {...movie, ...body};


    return new Response(JSON.stringify(movies[movieIndex]), {status: 200})
} 


export async function DELETE(_req: Request, {params}: {params: {id: string}}){
    const {id} = await params;

    let movieIndex = movies.findIndex((el) => el.id === Number(id));

    if(movieIndex === -1) {
        return new Response("Movie not found", {status: 404});
    }

    movies.splice(movieIndex, 1);

    return new Response("Movie deleted successfully", {status: 200});

}