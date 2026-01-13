import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
   <div className='font-[font2] flex items-center justify-center lg:gap-10 gap-3 md:gap-5'>
    <div className='lg:border-3 border-2 hover:border-[#D3FD50] hover:text-[#D3FD50] lg:h-30 flex items-center lg:px-10 px-5 border-white rounded-full uppercase'>
    <Link className='text-[6.5vw] mt-2' to='/projects'>Projects</Link>
    </div>
    <div className='lg:border-3 border-2 hover:border-[#D3FD50] hover:text-[#D3FD50] lg:h-30 flex items-center lg:px-10 px-5 border-white rounded-full uppercase'>
    <Link className='text-[6.5vw] mt-2' to='/agency'>Agents</Link>
    </div>
   </div>
  )
}

export default HomeBottomText