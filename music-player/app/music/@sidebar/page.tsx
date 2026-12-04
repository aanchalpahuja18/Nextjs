import React from 'react'
import { Clock, Home, TrendingUp } from 'lucide-react'

const Sidebar = async () => {
    await new Promise(resolve => {
        setTimeout(() => {
            resolve("Content is currently loading...")
        }, 500)
    })
  return (
    <aside className='w-64 bg-[#111111] text-white flex flex-col justify-between p-4 min-h-screen'>
      <section>
        <h2 className='text-lg font-bold'>Menu</h2>
        <nav className='mt-4'>
            <ul>
                <li className="flex items-center gap-2 p-2 hover:bg-[#171717] rounded-md cursor-pointer mt-4">
                    <Home/> Discover
                </li>
                <li className="flex items-center gap-2 p-2 hover:bg-[#171717] rounded-md cursor-pointer mt-4">
                    <TrendingUp/> Trending
                </li>
                <li className="flex items-center gap-2 p-2 hover:bg-[#171717] rounded-md cursor-pointer mt-4">
                    <Clock/> Recent
                </li>
            </ul>
        </nav>
      </section>


      <section>
        <h2 className='mt-6 text-xl font-bold'>Favourite</h2>
        <ul className='mt-2 mb-8'>
            {[1,2,3,4,5].map((el) => {
                return (
                    <div key={el} className='flex mt-8 gap-4'>
                        <img src="https://cdn-icons-png.flaticon.com/512/9784/9784055.png" className='h-15 w-15 rounded-md bg-gray-700'/>
                        <div>
                            <p className='text-white'>Random</p>
                            <p className='text-sm text-gray-400'>Person</p>
                        </div>
                    </div>
                )
            })}
        </ul>
      </section>
    </aside>
  )
}

export default Sidebar
