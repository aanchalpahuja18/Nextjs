import React from 'react'

const ProductsPage = async ({params}: {params: {slug: string[]}}) => {
    const {slug} = await params;
  return (
    <div>
        <h1 className='bg-pink-400 w-fit p-2 text-white text-5xl mt-10'>Handling Dynamic URL segments in Next</h1> <br /> <br />

        <p className='bg-slate-800 text-white p-2 w-fit'>Products: {slug.join(", ")}</p> <br />
      {slug.map((el) => {
        return (
            <li key={el}>{el}</li>
        )
      })}
    </div>
  )
}

export default ProductsPage
