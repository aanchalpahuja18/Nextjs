import { products } from '@/app/db/products';
import React from 'react'

const InterceptedProduct = async ({params}: {params: {id: string}}) => {

    const {id} = await params;

  const product = products.find((el) => el.id === Number(id));
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white p-8 rounded-lg shadow-lg text-center relative">
        <h1 className="text-3xl mb-4">{product?.name}</h1>

        <img src={product?.image} alt={product?.name} className="w-160 mx-auto rounded-lg"/>

        <p className="text-2xl mt-4">Price: ${product?.price}</p>
      </div>
    </div>
  )
}

export default InterceptedProduct
