import React, { ReactNode } from 'react'

const Layout = ({children, sidebar, songs}: {children: ReactNode, sidebar: ReactNode, songs: ReactNode}) => {
  return (
    <div className='flex bg-[#191919]'>
      {sidebar}
      <div className='flex-1 p-6'>
        {songs}
      </div>
      <div>
        {children}
      </div>
    </div>
  )
}

export default Layout
