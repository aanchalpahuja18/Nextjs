import React, { ReactNode } from 'react'

const Layout = ({children, id}: {children: ReactNode, id: ReactNode}) => {
  return (
    <div>
      {children}
      {id}
    </div>
  )
}

export default Layout
