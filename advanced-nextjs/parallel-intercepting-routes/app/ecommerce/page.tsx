import Link from 'next/link';
import React from 'react'
import { products } from '../db/products';

const Ecommerce = () => {
  return (
    <div>
      <section className='m-16'>
        <h1 className='text-3xl mb-3'>Ecommerce</h1>

        <section className='flex gap-3'>
            {products.map((el) => {
                return (
                    <div className='w-50 border' key={el.id}>

                        <Link href={`/ecommerce/${el.id}`}>
                            <img src={el.image} alt={el.name} />
                            <h2>{el.name}</h2>
                            <p>{el.price}</p>
                        </Link>
                    </div>
                )
            })}
        </section>
      </section>
    </div>
  )
}

export default Ecommerce
