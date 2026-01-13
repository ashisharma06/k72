import React from 'react'

const ProjectCard = (props) => {

    return (
        <>
            <div className='lg:w-1/2 h-full group hover:rounded-[70px] rounded-none overflow-hidden transition-all relative'>
                <img className='h-full w-full object-cover' src={props.image1} alt="" />
                <div className=' opacity-0 group-hover:opacity-100 transition-all absolute top-0 left-0 bg-black/10 h-full w-full flex items-center justify-center'>
                    <h2 className=' uppercase text-6xl font-[font1] border-3 rounded-full pt-2 px-5 text-white'>view project</h2>
                </div>
            </div>
            <div className='lg:w-1/2 h-full group hover:rounded-[70px] rounded-none overflow-hidden transition-all relative'>
                <img className='h-full w-full object-cover' src={props.image2} alt="" />
                <div className=' opacity-0 group-hover:opacity-100 transition-all absolute top-0 left-0 bg-black/10 h-full w-full flex items-center justify-center'>
                    <h2 className=' uppercase text-6xl font-[font1] border-3 rounded-full pt-2 px-5 text-white'>view project</h2>
                </div>
            </div>
        </>
    )
}

export default ProjectCard