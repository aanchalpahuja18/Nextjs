import { Pause, Play, SkipBack, SkipForward } from 'lucide-react'
import React from 'react'

const Player = () => {
  return (
    <div className='fixed bottom-0 left-[35%] W-[40rem] bg-[#171717] p-4 flex items-center justify-between text-white'>
      <div className='w-16 h-16 bg-gray-700 rounded-md'></div>
      <div className='flex items-center gap-6'>
        <SkipBack size={24} className='cursor-pointer hover:text-white transition-colors'/>
        <Play size={24} className='cursor-pointer hover:text-gray-300 text-white transition-colors'/>
        <Pause size={24} className='cursor-pointer text-white hover:text-gray-300 transition-colors hidden'/>
        <SkipForward size={24} className='cursor-pointer hover:text-white transition-colors'/>
      </div>

      <div className='flex items-center gap-4 text-gray-400 '>
         <span className=''>2:12</span>
         <div className='relative w-64 h-1 bg-gray-700 rounded-md' />

         <input type="range"  className=''/>
      </div>
      <span>3:11</span>
    </div>
  )
}

export default Player
