import React from 'react'
import Video from './Video'

const HomeHeroText = () => {
  return (
    <div className='font-[font1]  mt-57 md:mt-40 lg:mt-0 pt-5 text-center'>
      <div className='lg:text-[9.5vw] text-[11vw] uppercase lg:leading-[8vw] leading-[10vw] flex justify-center items-center'>The spark for</div>
      <div className='lg:text-[9.5vw] text-[11vw] uppercase lg:leading-[8vw] leading-[10vw] flex items-center justify-center'>all<div className='h-[7vw] w-[16vw] rounded-full -mt-5 overflow-hidden'><Video/></div>thing</div>
      <div className='lg:text-[9.5vw] text-[11vw] uppercase lg:leading-[8vw] leading-[10vw] flex justify-center items-center'>creative</div>
    </div>
  )
}

export default HomeHeroText