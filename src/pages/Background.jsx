import React, { useState } from 'react'
import { use } from 'react'
import { Button } from '../components/Button'

export const Background = () => {
    //let bgcolor="#ff0000"
    const [bgcolor,setbgcolor]=useState("#ffffff")
    const randomtext="abcdef0123456789"
    function backgroundColor(){
        let randomcolor=""
        for (let i=0; i<6; i++) {
          let randomnumber=Math.floor(Math.random()*15)
          randomcolor=randomcolor+randomtext[randomnumber]
        }
    
        // bgcolor="#"+randomcolor
        setbgcolor("#"+randomcolor)
        console.log(bgcolor,randomcolor)
    }
    
  return (
    <div className={`flex justify-center content-center items-center h-[100vh]`} style={{backgroundColor:bgcolor}}>
        <Button 
        buttonClick={backgroundColor}
        buttonStyle={"text-[#ac4be1] bg-[#d2c670] "}
        title= "ok"/>
        <button onClick={backgroundColor} className=' w-[150px] h-[50px] bg-red-400 mt-5 text-blue-600 border-width-purple-400 ml-4 shadow-lg shadow-pink-800 rounded-lg hover:text-yellow-800 hover:text-shadow-lg text-shadow-amber-900 '>
            change Background
        </button>
        <p>
            {bgcolor}
        </p>
        </div>
  )
}
