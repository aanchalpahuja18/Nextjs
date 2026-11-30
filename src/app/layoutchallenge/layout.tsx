import Link from 'next/link'
import React, { ReactNode } from 'react'

const layout = ({children}: {children: ReactNode}) => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header  */}
      <header className="bg-purple-800 text-white p-4">
        <nav>
        <ul className="flex space-x-4">
            <li>
                <Link href="/layoutchallenge/home" className="hover:text-purple-400">Home</Link>
            </li>
            <li>
                <Link href="/layoutchallenge/about" className="hover:text-purple-400">About</Link>
            </li>
            <li>
                <Link href="/layoutchallenge/contact" className="hover:text-purple-400">Contact</Link>
            </li>
        </ul>
      </nav>
      </header>
      {/* Sidebar and children */}
        <div className='flex flex-1'> 
            {/* Sidebar  */}
            <aside className="w-64 bg-purple-200 p-4">
                <ul>
                    <li>
                        <Link href="/layoutchallenge/category/technology" className="block py-2 hover:bg-purple-300">Technology</Link>
                    </li>
                    <li>
                         <Link href="/layoutchallenge/category/design" className="block py-2 hover:bg-purple-300">Design</Link>
                    </li>
                    <li>
                        <Link href="/layoutchallenge/category/business" className="block py-2 hover:bg-purple-300">Business</Link>
                    </li>
                </ul>
            </aside>
            <div className="flex-1 p-6 bg-white">
                {children}
            </div>
        </div>

      {/* Footer  */}
      <footer className="bg-purple-800 text-white text-center p-4 mt-4">
        <p>Made with love</p>
        <p>&copy; All rights reserved with Aanchal Pahuja</p>
      </footer>
    </div>
  )
}

export default layout
