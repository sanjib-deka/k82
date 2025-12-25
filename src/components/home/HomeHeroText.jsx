import React from 'react'
import Video from './Video'

const HomeHeroText = () => {
    return (
        <div className='font-[font1] mt-72 lg:mt-0 pt-5 text-center flex flex-col items-center justify-center h-full'>
            <div className='lg:text-[9.5vw] text-[12vw] justify-center flex items-center uppercase lg:leading-[8vw] leading-[10vw]'>
                Sanjib
            </div>
            <div className='lg:text-[9.5vw] text-[12vw] justify-center flex items-start uppercase lg:leading-[8vw] leading-[10vw]'>
                Kumar
                <div className='h-[7vw] w-[16vw] rounded-full -mt-3 overflow-hidden ml-4 mr-4 hidden lg:block'>
                    <Video />
                </div>
                Deka
            </div>
            <div className='lg:text-[4vw] text-[6vw] justify-center flex items-center uppercase lg:leading-[4vw] leading-[8vw] mt-4 text-[#D3FD50] font-[font2]'>
                A Builder
            </div>
        </div>
    )
}

export default HomeHeroText