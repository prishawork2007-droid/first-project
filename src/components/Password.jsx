import React, { useState } from 'react'
import { Button } from './Button'
const Password = () => {
 const [showpassword,setshowpassword]=useState(false)
 function togglebutton(){
    setshowpassword(showpassword?false:true)
 }
  return (
    <div>
        <input type={showpassword?"text":"password"}  placeholder='enter your password' className='h-8 border-4 border-blue-300 mb-4' />
       <Button title={showpassword?"hidepassword":"showpassword" }buttonClick={togglebutton} />

    </div>
  )
}

export default Password