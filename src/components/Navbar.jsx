import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
    const navlinks=["home","shop","contact","signup","admission","productcard","studentlist","contactus","aboutus","gallery","Cooking","Watch"]
  return (
    <div>
    <nav className='bg-black uppercase shadow w-full p-2'>
        <ul className='flex gap-3 w-full uppercase shadow-2xl text-white'>            
     {
     navlinks.map((curr)=>(
        <li>
            <Link to={"/"+curr} className='hover:text-red-800 hover:text-xl'>
            {curr}
            </Link>
        </li>
     ))}
        </ul>
    </nav>
    </div>
  )
}

export default Navbar