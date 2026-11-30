import React from 'react'
import Link from "next/link"

const MoviePage = () => {
    const movies = [
    { id: "1", title: "Inception" },
    { id: "2", title: "Interstellar" },
    { id: "3", title: "The Dark Knight" },
  ];
  return (
    <div className='p-6'>
      <h2 className="text-3xl font-semibold mb-4">Movies List</h2>
      <ul className='space-y-6'>
        {movies.map((movie) => {
            return (
                <li key={movie.id} className="bg-gray-800 p-4 rounded-lg">
                    <Link href={`/movies/${movie.id}`} className="text-blue-400 hover:text-blue-600">{movie.title}</Link>
                </li>
            )
        })}
      </ul>
    </div>
  )
}

export default MoviePage
