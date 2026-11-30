import React, { ReactNode } from 'react'
import Link from 'next/link'

const Layout = ({children}: {children: ReactNode}) => {
  return (
    <div>
        <nav>
            <ul>
                <li>
                    <Link href="/newlogin">Login Main Page</Link>
                </li>
                <li>
                    <Link href="/newlogin/loginuser">Login for a regular user</Link>
                </li>
                <li>
                    <Link href="/newlogin/loginadmin">Login for admin</Link>
                </li>
            </ul>
        </nav> 
        <br />
        <div className='bg-blue-400'>
            {children}
        </div>
    </div>
  )
}

export default Layout
