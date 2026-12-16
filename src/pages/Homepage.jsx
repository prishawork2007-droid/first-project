import React from 'react'

const Homepage = () => {
  return (
    <>
    <header className='bg-white shadow-2xl p-2 flex justify-between'>
        <div>
            <h3 className='uppercase text-violet-800 font-bold'>test</h3>
        </div>
        <nav>
            <ul className='flex gap-[10px]'>
                <li><a href="#" className='hover:text-blue-800'>Home</a></li>
                <li><a href="#" className='hover:text-blue-800'>shop</a></li>
                <li><a href="#" className='hover:text-blue-800'>contact</a></li>
            </ul>
        </nav>
    </header>
    </>
  )
}

export default Homepage