import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {

  return (
    <div className='font-[font2] flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-10 pb-10'>
      <p className='lg:absolute lg:w-[20vw] w-64 lg:right-20 right-0 bottom-28 lg:bottom-40 font-[font1] lg:text-sm text-xs lg:leading-relaxed leading-tight text-center lg:text-left mx-auto lg:mx-0 opacity-80'>
        Crafting immersive digital experiences with a focus on motion, interactivity, and storytelling. Bridging the gap between design and engineering to build brands with personality.
      </p>

      <div className='flex gap-4'>
        <div className='lg:border-3 border-2 hover:border-[#D3FD50] hover:text-[#D3FD50] lg:h-32 flex items-center px-6 pt-1 lg:px-10 border-white rounded-full uppercase transition-all duration-300'>
          <Link className='text-[5vw] lg:text-[2.5vw] mt-1' to='/projects'>Projects</Link>
        </div>
        <div className='lg:border-3 border-2 hover:border-[#D3FD50] hover:text-[#D3FD50] lg:h-32 flex items-center px-6 pt-1 lg:px-10 border-white rounded-full uppercase transition-all duration-300'>
          <Link className='text-[5vw] lg:text-[2.5vw] mt-1' to='/studio'>Studio</Link>
        </div>
      </div>
    </div>
  )
}

export default HomeBottomText