"use server"
import { redirect } from "next/navigation";
import {prisma} from "../utils/index"
import { revalidatePath } from "next/cache";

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
  console.log("Delete called with:", movieId, typeof movieId);

  try {
    const deleted = await prisma.movie.delete({ where: { id: movieId } });
    console.log("Deleted:", deleted);
  } catch (e) {
    console.error("Delete failed:", e);
    throw e;
  }

  revalidatePath("/all-movies");
}
  

export async function editMovie(formData: FormData) {
    const id = formData.get("movieID") as string
    const newTitle = formData.get("title") as string
    const newDescription = formData.get("description") as string
    const newImageUrl = formData.get("imageUrl") as string

    await prisma.movie.update({
        where: {
            id: id
        },
        data: {
            title: newTitle,
            description: newDescription,
            image: newImageUrl
        }
    })
}

