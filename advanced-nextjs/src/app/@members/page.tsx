import Link from 'next/link'
import React from 'react'

const Members = async () => {
   await new Promise(resolve => setTimeout(() => {
        resolve("Content is loading please wait.....")
    }, 4000))
  return (
    <div className='border w-120 p-40'>
      Members

      <br />

      <Link href="/salaries">Go to salary page</Link>
    </div>
  )
}

export default Members
