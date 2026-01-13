import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Agency from './pages/Agency.jsx'
import Projects from './pages/Project.jsx'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'
import Navbar from './components/Navigation/Navbar.jsx'
import FullScreenNav from './components/Navigation/FullScreenNav.jsx'

const App = () => {


  return (
    <div className='overflow-x-hidden'>
      <Navbar/>
      <FullScreenNav/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/agency' element={<Agency/>}/>
        <Route path='/projects' element={<Projects/>}/>
      </Routes>
    </div>
  )
}

export default App