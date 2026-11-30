import Link from 'next/link'
import React, { ReactNode } from 'react'

const AdminLayout = ({children}: {children: ReactNode}) => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Admin Header  */}
      <header className="bg-blue-800 text-white p-4">
        <h1 className='text-2xl'>Admin Panel</h1>
        <nav>
        <ul className="flex space-x-4">
            <li>
                <Link href="/layoutchallenge/admin/dashboard" className="hover:text-gray-300">Dashboard</Link>
            </li>
            <li>
                <Link href="/layoutchallenge/admin/users" className="hover:text-gray-300">Users</Link>
            </li>
            <li>
                <Link href="/layoutchallenge/admin/settings" className="hover:text-gray-300">Settings</Link>
            </li>
        </ul>
      </nav>
      </header>
      {/* Sidebar and children of Admin*/}
        <div className='flex flex-1'> 
            {/* Sidebar  */}
            <aside className="w-64 bg-gray-100 p-4">
                <ul>
                    <li>
                        <Link href="/layoutchallenge/admin/dashboard" className="block py-2 hover:bg-gray-300">Dashboard</Link>
                    </li>
                    <li>
                         <Link href="/layoutchallenge/admin/users" className="block py-2 hover:bg-gray-300">Users</Link>
                    </li>
                    <li>
                        <Link href="/layoutchallenge/admin/settings" className="block py-2 hover:bg-gray-300">Settings</Link>
                    </li>
                </ul>
            </aside>
            <div className="flex-1 p-6 bg-white">
                {children}
            </div>
        </div>

      {/* Admin Footer  */}
      <footer className="bg-blue-800 text-white text-center p-4 mt-4">
        <p>Made with love</p>
        <p>&copy; All rights reserved with Aanchal Pahuja</p>
      </footer>
    </div>
  )
}

export default AdminLayout
