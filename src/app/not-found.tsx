import Link from 'next/link'
import React from 'react'

const NotFound = () => {
  return (
    <div className='flex justify-center items-center min-h-screen bg-gray-900'>
      <div>
        <h1 className='text-red-400 text-3xl'>Sorry, ye page mujhe nahi mila!</h1>
        <p className='text-white text-md mt-6'>You might want to check the URL or go to <Link href="/" className='text-blue-300 underline'>Home</Link></p>
      </div>
    </div>
  )
}

export default NotFound
