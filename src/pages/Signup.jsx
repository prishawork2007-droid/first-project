import React, { useState } from 'react'

const Signup = () => {
    const [fullname,setFullname]=useState("");
    const [phone,setPhone]=useState("");
    const [email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const [confirmpassword,setConfirmpassword]=useState("");
    function onsubmitform(e){
      e.preventDefault();
      console.log("fullname",fullname,"phone",phone,"email",email,"password",password,"confirmpassword",confirmpassword );
    }
  return (
    <div className='bg-white shadow-2xl p-4  ml-2 rounded border-1 border-amber-200 h-[500px] w-[500px] mt-4'>
        <h1 className='text-center' >sign up</h1>
     <form action="#" className='item-center gap-4 flex flex-col' onSubmit={(e)=>onsubmitform(e)}>
     <div className='flex flex-col  '> 
      <label htmlFor="fullname">full name <span className=' text-red-800'>*</span></label>
      <input className='bg-white shadow rounded p-2 outline-none border-amber-100 border-2  ' type="text" placeholder='enter your name' value={fullname} onChange={(e)=>setFullname (e.target.value)} />
     </div>
     <div className='flex flex-col'> 
     <label htmlFor="phone">phone <span className=' text-red-800'>*</span></label>
      <input className='bg-white shadow rounded p-2 outline-none border-amber-100 border-2   ' type="number" placeholder='enter your phone' value={phone} onChange={(e)=>setPhone(e.target.value)} />
      </div>
     <div className='flex flex-col'> 
      <label htmlFor="email">email <span className=' text-red-800'>*</span></label>
      <input className='bg-white shadow rounded p-2 outline-none border-amber-100 border-2   ' type="email" placeholder='enter your email'value={email} onChange={(e)=>setEmail(e.target.value)} />
     </div>
     <div className='flex flex-col'> 
      <label htmlFor="password">password <span className=' text-red-800'>*</span></label>
      <input className='bg-white shadow rounded p-2 outline-none border-amber-100 border-2   ' type="password" placeholder='enter your password' value={password} onChange={(e)=>setPassword(e.target.value)}/>
     </div>
     <div className='flex flex-col'> 
      <label htmlFor="confirmpassword">confirmpassword <span className=' text-red-800'>*</span></label>
      <input className='bg-white shadow rounded p-2 outline-none border-amber-100 border-2   ' type="password" placeholder='enter your confirm password'value={confirmpassword} onChange={(e)=>setConfirmpassword(e.target.value)} />
     </div>
     <button type='submit' className='text-center p-1 bg-amber-500 hover:text-white hover:bg-blue-400'>submit </button>
     </form>
    </div>
  )
}

export default Signup