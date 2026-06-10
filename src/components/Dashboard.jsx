import React, { useState } from 'react'
import { NavLink, Outlet } from 'react-router'

export const Dashboard = () => {
  
  const [name, setName] = useState('')
  console.log(name)
  const [storValue, setStorValue] = useState('')
  
  const RemoveInputVlaue = ()=>{
    if(!name.trim()) return;
    setStorValue(name);
    setName('')
    console.log(storValue)
  }

  return (
    <div className='flex'>
       <header className='bg-black'>

         <input value={name} onChange={(e)=> setName(e.target.value)} type="text" placeholder='Type input value' className='bg-white m-4 w-32 border-none outline-none py-1 px-1 rounded-sm text-sm focus:bg-amber-300'/>
         <button onClick={RemoveInputVlaue} className='bg-blue-400 hover:bg-blue-500 w-32 flex justify-center items-center m-auto py-0.5 rounded-sm -mt-3.5 cursor-pointer'>Value Set</button>
         <nav className='h-screen w-40 flex justify-center items-center'>
          <ul className='space-y-4'>
            {
              storValue? <li><NavLink to='aboutMe' className={({isActive})=> isActive? 'text-green-600':'text-white'}>{storValue}</NavLink></li>:<li className='text-white border border-pink-300 py-1 px-3 font-semibold'>Type Input</li>
            }
            <li><NavLink to='contactMe' className={({isActive})=> isActive? 'text-green-600':'text-white'}>Contact Me</NavLink></li>
            <li><NavLink to='cart' className={({isActive})=> isActive? 'text-green-600':'text-white'}>Cart</NavLink></li>
            <li><NavLink to='myCv' className={({isActive})=> isActive? 'text-green-600':'text-white'}>My CV</NavLink></li>
          </ul>
         </nav>
         <li><NavLink to='/' className='text-white font-semibold fixed bottom-0 left-6'>GO TO HOME</NavLink></li>
       </header>

       <main className='flex justify-center items-center w-full'>
        <Outlet/>
       </main>
    </div>
  )
}
