"use client"
import Password from '@/components/Password'
import Profile from '@/components/Profile'
import Settings from '@/components/Settings'
import React from 'react'

const Dashboard = () => {
  return (
    <div>
      <Settings/>
      <Profile/>
      <Password/>
    </div>
  )
}

export default Dashboard
