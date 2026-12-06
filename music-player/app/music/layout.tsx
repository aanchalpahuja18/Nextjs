import React, { ReactNode } from 'react'

const Layout = ({children, sidebar, songs, player}: {children: ReactNode, sidebar: ReactNode, songs: ReactNode, player: ReactNode}) => {
  return (
    <div className='flex bg-[#191919]'>
      {sidebar}
      <div className='flex-1 p-6'>
        {songs}
        {player}
      </div>
      <div>
        {children}
      </div>
    </div>
  )
}

export default Layout
