"use server"
import { redirect } from "next/navigation";
import {prisma} from "../utils/index"


export async function addMovie(formData: FormData) {
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const imageUrl = formData.get("imageUrl") as string;

    console.log("Title", title)
    console.log("Desc", description)
    console.log("Image Url", imageUrl)

    const newMovie = await prisma.movie.create({
        data: {
            title: title,
            description: description, 
            image: imageUrl
        }
    })
    console.log("Movie added")

    redirect("/all-movies")
}

export async function deleteMovie(formData: FormData) {
  const movieId = formData.get("movieID") as string;
  await prisma.movie.delete({ where: { id: movieId } });
}
  

