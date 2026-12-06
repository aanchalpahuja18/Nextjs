import { Clock, Heart } from 'lucide-react';
import Link from 'next/link';
import React from 'react'

const SongsList = async () => {

    await new Promise(resolve => {
        setTimeout(() => {
            resolve("Content is loading....")
        }, 4000)
    })

    const songs = [
  {
    id: 1,
    artist: "Philippe", 
    title: "Gone Gone Gone", 
    time: "2:19",
  },
  {
    id: 2,
    artist: "Fumez",
    title: "(Zone 2) Trizzac X Kwengface X Karma X LR - Plugged In W Fumez The Engineer",
    time: "4:11",
  },
  { id: 3, 
    artist: "Joyner Lucas", 
    title: "Best For Me", 
    time: "3:11" 
    },
  {
    id: 4,
    artist: "Laddskii",
    title: "#OFB Kash X Laddskii - Rumble Reload",
    time: "0:00", 
  },
  {
    id: 5,
    artist: "TODO", // add your 5th song here
    title: "TODO",
    time: "0:00",
  },
];
  return (
    <div className='w-[96%] mx-auto px-4 '>
      <h2 className='text-3xl text-white mb-6 mt-8 font-bold'>Songs Collection</h2>
      <ul className='space-y-4'>
        {songs.map((el) => {
            
            return (
                <div>
                    <Link href={`/music/${el.id}/`} key={el.id}></Link>
                <li key={el.id} className='flex items-center justify-between p-3 hover:bg-[#2A2929] rounded-md cursor-pointer transition-all duration-200 ease-in-out transform hover:scale-105'>
                    <div className='flex items-center gap-5'>
                        <img src="" className='h-16 w-16 shrink-0 bg-gray-700 rounded-md' />
                        <div>
                            <p className='text-white font-medium '>{el.artist}</p>
                            <p className='text-sm text-gray-400'>{el.title}</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-6 text-gray-400'>
                        <div className='flex items-center gap-1'>
                            <Clock size={16}/>
                            <span>{el.time}</span>
                        </div>
                        <Heart size={16} className='cursor-pointer hover:text-red-500'/>
                        <button className='text-lg font-bold'>:</button>
                    </div>
                </li>
                </div>
            )
        })}
      </ul>
    </div>
  )
}

export default SongsList
