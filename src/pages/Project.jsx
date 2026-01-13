import React, { useContext } from 'react'
import ProjectCard from '../components/Projects/ProjectCard'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import { NavColorContext } from '../context/NavContext'

const Project = () => {
  
   const projects = [
    {
        image1:'https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---Thumbnail.jpg?w=1280&h=960&s=650a04dfc31ad85bfc64c0ddccc83f1e',
        image2:'https://k72.ca/images/caseStudies/COUP_FUMANT/CF_thumbnail.jpg?w=1280&h=960&s=c119303a20520c4188aa3f592038fd4c',
    },
    {
        image1:'https://k72.ca/images/caseStudies/Opto_Reseau_Brand/opto_thumbnail2.jpg?w=1280&h=960&s=7f23d7d824eb04c784dcf51380fe3996',
        image2:'https://k72.ca/images/caseStudies/A_table/thumbnailimage_atable2.jpg?w=1280&h=960&s=b1cfc8abd6135cf78017737130e49e47',
    },
    {
        image1:'https://k72.ca/images/caseStudies/LAMAJEURE_-_Son_sur_mesure/chalaxeur-thumbnail_img.jpg?w=1280&h=960&s=1d30e394b903c242ad9a4f2cb2463cda',
        image2:'https://k72.ca/images/caseStudies/SHELTON/thumbnailimage_shelton.jpg?w=1280&h=960&s=63d0eaa180cbc02d3ada285ad9ef1479',
    },
    {
        image1:'https://k72.ca/images/caseStudies/BAnQ_100TEMPS/100temps_Thumbnail.jpg?w=1280&h=960&s=5c944bb014f8643227ad7bb117fccc14',
        image2:'https://k72.ca/images/caseStudies/Opto/thumbnailimage_opto.jpg?w=1280&h=960&s=938f0bfb3de1ff2a2846b884eec2d757',
    }]

    gsap.registerPlugin(ScrollTrigger)

    useGSAP(() => {
      gsap.from('.hero',{
        height:'100px',
        stagger:{
          amount:0.4
        },
        scrollTrigger:{
          trigger:'.lol',
          start: 'top 100%',
          end:'top -200%',
          scrub:1,
        }
      })
    })





  return (
    <div className='lg:p-4 p-2'>
      <div className=' pt-[45vh]'>
        <h2 className='font-[font2] lg:text-[8.5vw] text-5xl uppercase'>Projects</h2>
      </div>
      <div className='-lg:mt-10 lol'>
        {projects.map((element,index) => {
          return  <div key={index} className='hero w-full lg:h-[700px] flex lg:flex-row flex-col lg:gap-4 gap-2 mb-4'>
            <ProjectCard image1={element.image1} image2={element.image2}/>
          </div>
        })}
      </div>
    </div>
  )
}

export default Project