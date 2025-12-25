import React from 'react'
import HomeHeroText from '../components/home/HomeHeroText'
import HomeBottomText from '../components/home/HomeBottomText'

const Home = () => {
  return (
    <div className="relative text-white overflow-hidden">

      {/* BACKGROUND VIDEO */}
      <div className="fixed inset-0 -z-10">
        <video
          src="/hero.mp4"          // ✅ video from public folder
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="w-full h-full object-cover"
        />
      </div>

      {/* CONTENT OVER VIDEO */}
      <div className="relative min-h-screen flex flex-col justify-between pb-5">
        <HomeHeroText />
        <HomeBottomText />
      </div>

    </div>
  )
}

export default Home
