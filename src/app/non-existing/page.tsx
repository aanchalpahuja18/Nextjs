import React from 'react'
import { redirect } from 'next/navigation'

const NonExisting = () => {
    redirect("/not-found")
}

export default NonExisting
