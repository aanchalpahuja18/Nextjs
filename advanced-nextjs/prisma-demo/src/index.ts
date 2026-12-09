//importing prisma client from prisma package
import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../generated/prisma/client.js";

//instance of prisma client
const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function createMovie() {
    const newMovie = await prisma.movie.create({
        data: {
            title: "Inception",
            description: "A cinmatic experience that seemlessly blends with reality and dreams.",
            genre: "Sci-Fi",
            releaseDate: new Date("2010-07-16"),
            ratings: 8.8,

        }

    })

    console.log(newMovie);
}

async function createManyMovies() {
    const manyMovies = await prisma.movie.createMany({
        data: [
            {
            title: "Dhurandhar",
            description: "An action movie that resembles a spy universe in the real world",
            genre: "Action",
            releaseDate: new Date("2026-12-5"),
            ratings: 9.2,
        },
        {
            title: "Intersteller",
            description: "A scenic fiction epic",
            genre: "Sci-Fi",
            releaseDate: new Date("2014-11-07"),
            ratings: 8.9,
        },
        {
            title: "The Dark Knight",
            description: "A superhero movie that follows the story of Batman",
            genre: "Action",
            releaseDate: new Date("2008-07-05"),
            ratings: 9.2,
        }
        ]
    })

    console.log(manyMovies)
}

async function getAllMovies(){
    const movies = await prisma.movie.findMany();
    console.log(movies)
}

async function getMovieById(movieId: number){
    const movie = await prisma.movie.findUnique({
        where: {
            id: movieId
        }
    })

    console.log("Movie found!", movie)
}

async function updateMovie(movieId: number, updatedTitle: string, updatedDescription: string){
    const updatedMovie = await prisma.movie.update({
        where: {id: movieId},
        data: {
            title: updatedTitle,
            description: updatedDescription
        }
    })

    console.log("Updated movie", updatedMovie)
}

async function deleteMovie(movieId: number){
    const deletedMovie = await prisma.movie.delete({
        where: {
            id: movieId
        }
    })

    console.log("Deleted movie is", deletedMovie);
}

//function which will allow us to run the queries to the database
async function main() {
  //CRUD Operations:
//   await createMovie();

//   await createManyMovies();

    // await getAllMovies();

    // await getMovieById(3);

    // await updateMovie(4, "Suits", "Aura-farming series showing the legal drama")

    await deleteMovie(2);
}

main()
  .then(async () => await prisma.$disconnect())
  .catch(async (e) => {
    console.log("Error: ", e);
    await prisma.$disconnect();
    process.exit(1);
  });