"use client"
import React, { ReactNode } from 'react'
import Link from 'next/link'
import { useState } from 'react'

const layout = ({children}: {children: ReactNode}) => {
    const [name, setName] = useState("");
  return (
    <div>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} className='border border-black mt-10'/>
      <br />


      <Link href="/analytics/revenue">Revenue</Link> &nbsp;
      <Link href="/analytics/stats">Stats</Link>
    </div>
  )
}

export default layout
