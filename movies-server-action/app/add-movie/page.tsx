"use client"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import React from 'react'
import * as actions from "@/actions/index"

const AddMovie = () => {
  return (
    <div className="w-10/12 mx-auto p-10">
      <h1 className="text-4xl font-bold mb-4">Add a new movie</h1>
      <form action={actions.addMovie} className="flex flex-col gap-4">
        <Label htmlFor='title'>Title</Label>
        <Input id="title" type="text" name="title" required/>
        <Label htmlFor='description'>Description</Label>
        <textarea id="description" name="description" required className="w-full p-2 border rounded"/> 
        <Label htmlFor='imageUrl'>Image Url</Label>
        <Input id="imageUrl" type='text' name="imageUrl" required/> 

        <Button type='submit'>Add Movie</Button>
        
      </form>
    </div>
  )
}

export default AddMovie