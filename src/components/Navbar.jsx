import React from 'react'
import { NavLink, Outlet } from 'react-router'

const Navbar = () => {
  return (
    <>
        <header>
            <ul className='flex justify-center space-x-5 bg-black/70 text-white py-2'>
            <li><NavLink to="/" className={({isActive})=> isActive? 'text-blue-500':'hover:text-green-500 transition-all duration-300'}>Home</NavLink></li>
            <li><NavLink to="/about" className={({isActive})=> isActive? 'text-blue-500':'hover:text-green-500 transition-all duration-300'}>About</NavLink></li>
            <li><NavLink to="/block" className={({isActive})=> isActive? 'text-blue-500':'hover:text-green-500 transition-all duration-300'}>Block</NavLink></li>
            <li><NavLink to="/contact" className={({isActive})=> isActive? 'text-blue-500':'hover:text-green-500 transition-all duration-300'}>Contact</NavLink></li>
            <li><NavLink to="/dashboard" className={({isActive})=> isActive? 'text-blue-500':'hover:text-green-500 transition-all duration-300'}>Dashboard</NavLink></li>
            </ul>
        </header>

        <main className='flex relative justify-center items-center h-screen'>
            <Outlet/>
        </main>

        <main className='absolute bg-black text-white px-6 space-x-16 top-10 left-0 flex items-center h-screen max-w-3/10'>
            <ul className=''>
            <li><NavLink to="/" className={({isActive})=> isActive? 'text-blue-500':'hover:text-green-500 transition-all duration-300'}>Home</NavLink></li>
            <li><NavLink to="/about" className={({isActive})=> isActive? 'text-blue-500':'hover:text-green-500 transition-all duration-300'}>About</NavLink></li>
            <li><NavLink to="/block" className={({isActive})=> isActive? 'text-blue-500':'hover:text-green-500 transition-all duration-300'}>Block</NavLink></li>
            <li><NavLink to="/contact" className={({isActive})=> isActive? 'text-blue-500':'hover:text-green-500 transition-all duration-300'}>Contact</NavLink></li>
            <li><NavLink to="/dashboard" className={({isActive})=> isActive? 'text-blue-500':'hover:text-green-500 transition-all duration-300'}>Dashboard</NavLink></li>
            </ul>
        </main>

    </>
    
  )
}

export default Navbar