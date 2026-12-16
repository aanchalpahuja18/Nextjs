import { prisma } from '@/utils'
import React from 'react'
import ShowMovie from '@/components/ui/custom/ShowMovie';

const AllMovies =  async () => {
    const movies = await prisma.movie.findMany();
  return (
    <div className="w-10/12 mx-auto p-10">
      <h1 className="text-4xl font-bold mb-4">All Movies</h1>
      <div className="grid grid-cols-3 gap-4">
        {
            movies.length > 0 ? (
                movies.map((el) => {
                    return (
                        <ShowMovie key={el.id} data={el}/>
                    )
                })
            ) : (
                <p>No Movies added yet</p>
            )
        }
      </div>
    </div>
  )
}

export default AllMovies