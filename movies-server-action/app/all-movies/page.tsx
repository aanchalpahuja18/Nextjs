import { prisma } from '@/utils'
import React from 'react'
import ShowMovie from '@/components/ui/custom/ShowMovie';

const AllMovies =  async () => {
    const movies = await prisma.movie.findMany();
  return (
    <div>
      <h1>All Movies</h1>
      <div>
        {
            movies.length > 0 ? (
                movies.map((el) => {
                    return (
                        <ShowMovie key={el.id} movie={el}/>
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