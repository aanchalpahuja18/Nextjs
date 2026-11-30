import React from 'react'

const UserProfile = async ({params}: {params: {id: string}}) => {
    const {id} = await params;
  return (
    <div>
      User Profile: {id}
    </div>
  )
}

export default UserProfile
